// Local diagnostic: prints Neon Postgres connectivity and Medusa table/row counts.
const fs = require("fs")
const path = require("path")
const { Client } = require("pg")

const env = Object.fromEntries(
  fs
    .readFileSync(path.join(__dirname, "..", "apps", "backend", ".env"), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z0-9_]+=/.test(l))
    .map((l) => {
      const i = l.indexOf("=")
      return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, "")]
    })
)

async function main() {
  const which = process.argv[2] === "unpooled" ? "DATABASE_URL_UNPOOLED" : "DATABASE_URL"
  const client = new Client({ connectionString: env[which] })
  await client.connect()
  const v = await client.query("select version(), current_database(), inet_server_addr() is not null as tcp")
  console.log(`[${which}]`, v.rows[0].version.split(",")[0], "db:", v.rows[0].current_database)
  const t = await client.query(
    "select count(*)::int as n from information_schema.tables where table_schema='public'"
  )
  console.log("public tables:", t.rows[0].n)
  for (const table of ["mikro_orm_migrations", "script_migrations", "product", "region", "user", "api_key", "sales_channel"]) {
    try {
      const r = await client.query(`select count(*)::int as n from "${table}"`)
      console.log(`${table}:`, r.rows[0].n)
    } catch (e) {
      console.log(`${table}: (missing)`)
    }
  }
  await client.end()
}

main().catch((e) => {
  console.error("DB CHECK FAILED:", e.message)
  process.exit(1)
})
