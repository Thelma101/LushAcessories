// Local end-to-end check of the Neon-backed services through the running app.
// Postgres: storefront reads + a cart write through the Store API, confirmed in the DB.
// Object Storage: Admin upload -> public URL -> anonymous read -> delete.
const fs = require("fs")
const path = require("path")
const { Client } = require("pg")

const BACKEND = "http://localhost:9000"
const STOREFRONT = "http://localhost:8000"
const ADMIN_EMAIL = "admin@lushaccessories.ng"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

const readEnv = (file) =>
  Object.fromEntries(
    fs
      .readFileSync(file, "utf8")
      .split(/\r?\n/)
      .filter((l) => /^[A-Z0-9_]+=/.test(l))
      .map((l) => {
        const i = l.indexOf("=")
        return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, "")]
      })
  )

const APPS = path.join(__dirname, "..", "apps")
const backendEnv = readEnv(path.join(APPS, "backend", ".env"))
const storefrontEnv = readEnv(path.join(APPS, "storefront", ".env.local"))
const PK = storefrontEnv.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY

const ok = (label, detail) => console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`)
const fail = (label, detail) => {
  console.log(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`)
  process.exitCode = 1
}

async function postgres() {
  console.log("\n== Postgres (Neon, pooled DATABASE_URL via Medusa) ==")

  // /ng/store lists products client-side, so check server-rendered product pages.
  const pages = [
    ["teardrop-crystal-earrings", "Teardrop Crystal Drop Earrings"],
    ["golden-hour-gift-set", "Golden Hour Gift Set"],
    ["cascade-layer-necklace", "Cascade Layer Necklace"],
  ]
  for (const [handle, title] of pages) {
    const page = await fetch(`${STOREFRONT}/ng/products/${handle}`)
    const html = await page.text()
    html.includes(title) && html.includes("/product-images/")
      ? ok(`storefront PDP ${handle}`, `HTTP ${page.status}, title + Neon image rendered`)
      : fail(`storefront PDP ${handle}`, `HTTP ${page.status}`)
  }

  const regions = await (await fetch(`${BACKEND}/store/regions`, { headers: { "x-publishable-api-key": PK } })).json()
  const ng = regions.regions?.find((r) => r.countries?.some((c) => c.iso_2 === "ng"))
  if (!ng) return fail("Store API region lookup", JSON.stringify(regions).slice(0, 200))
  ok("Store API reads region", `${ng.name} (${ng.currency_code})`)

  const cartRes = await fetch(`${BACKEND}/store/carts`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-publishable-api-key": PK },
    body: JSON.stringify({ region_id: ng.id, email: "e2e-check@lushaccessories.ng" }),
  })
  const cart = (await cartRes.json()).cart
  if (!cart?.id) return fail("Store API creates cart", `HTTP ${cartRes.status}`)
  ok("Store API writes cart", cart.id)

  const db = new Client({ connectionString: backendEnv.DATABASE_URL })
  await db.connect()
  const row = await db.query("select id, email, currency_code from cart where id = $1", [cart.id])
  await db.end()
  row.rowCount === 1
    ? ok("cart row read back directly from Neon", `${row.rows[0].email}, ${row.rows[0].currency_code}`)
    : fail("cart row read back from Neon", "row not found")
}

async function objectStorage() {
  console.log("\n== Object Storage (Neon bucket product-images via Medusa file-s3) ==")
  if (!ADMIN_PASSWORD) return fail("admin login", "ADMIN_PASSWORD env var not set")

  const auth = await fetch(`${BACKEND}/auth/user/emailpass`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  })
  const { token } = await auth.json()
  if (!token) return fail("admin login", `HTTP ${auth.status}`)
  ok("admin login", `HTTP ${auth.status}`)

  const bytes = fs.readFileSync(path.join(APPS, "storefront", "public", "brand", "profile.jpg"))
  const form = new FormData()
  form.append("files", new Blob([bytes], { type: "image/jpeg" }), "e2e-check.jpg")
  const up = await fetch(`${BACKEND}/admin/uploads`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}` },
    body: form,
  })
  const uploaded = (await up.json()).files?.[0]
  if (!uploaded?.url) return fail("admin upload", `HTTP ${up.status}`)
  const expectedPrefix = `${backendEnv.AWS_ENDPOINT_URL_S3}/product-images/`
  uploaded.url.startsWith(expectedPrefix)
    ? ok("admin upload stored in Neon bucket", uploaded.url)
    : fail("admin upload stored in Neon bucket", uploaded.url)

  const pub = await fetch(uploaded.url)
  const body = Buffer.from(await pub.arrayBuffer())
  pub.status === 200 && body.equals(bytes)
    ? ok("anonymous public read", `HTTP ${pub.status}, ${body.length} bytes, identical to source`)
    : fail("anonymous public read", `HTTP ${pub.status}, ${body.length}/${bytes.length} bytes`)

  const del = await fetch(`${BACKEND}/admin/uploads/${encodeURIComponent(uploaded.id)}`, {
    method: "DELETE",
    headers: { authorization: `Bearer ${token}` },
  })
  const after = await fetch(uploaded.url)
  del.ok && after.status === 404
    ? ok("delete removes object", `DELETE ${del.status}, then GET ${after.status}`)
    : fail("delete removes object", `DELETE ${del.status}, then GET ${after.status}`)

  const products = await (
    await fetch(`${BACKEND}/store/products?limit=20&fields=handle,thumbnail`, { headers: { "x-publishable-api-key": PK } })
  ).json()
  const onNeon = products.products.filter((p) => p.thumbnail?.startsWith(expectedPrefix))
  const sample = onNeon[0] ? await fetch(onNeon[0].thumbnail, { method: "HEAD" }) : null
  onNeon.length === products.products.length && sample?.status === 200
    ? ok("catalog thumbnails served from Neon bucket", `${onNeon.length}/${products.products.length} products, sample HEAD ${sample.status}`)
    : fail("catalog thumbnails served from Neon bucket", `${onNeon.length}/${products.products.length} products`)
}

;(async () => {
  try {
    await postgres()
    await objectStorage()
  } catch (e) {
    fail("unexpected error", e.message)
  }
})()
