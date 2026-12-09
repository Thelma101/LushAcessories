/**
 * Idempotent Lush Accessories seed (Nigeria / NGN).
 *   npx medusa exec ./src/scripts/seed-lush.ts
 */
import type { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createCollectionsWorkflow,
  updateStoresWorkflow,
  updateRegionsWorkflow,
} from "@medusajs/medusa/core-flows"

const IMG = {
  earrings:
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80",
  rings:
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
  necklace:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
  bracelet:
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80",
  gift: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
  set: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=80",
}

type SeedVariant = {
  title: string
  sku: string
  finish: string
  size?: string
  price: number
}

type SeedProduct = {
  title: string
  category: string
  collection?: string
  description: string
  handle: string
  image: string
  withSize?: boolean
  variants: SeedVariant[]
}

const PRODUCTS: SeedProduct[] = [
  {
    title: "Teardrop Crystal Drop Earrings",
    category: "Earrings",
    collection: "new-arrivals",
    description:
      "Statement teardrop earrings with crystal facets — made to catch light from every angle.",
    handle: "teardrop-crystal-earrings",
    image: IMG.earrings,
    variants: [
      { title: "Gold", sku: "LUSH-EAR-TEAR-GOLD", finish: "Gold", price: 18500 },
      {
        title: "Silver",
        sku: "LUSH-EAR-TEAR-SILVER",
        finish: "Silver",
        price: 17500,
      },
    ],
  },
  {
    title: "Chunky Textured Stack Rings",
    category: "Rings",
    collection: "new-arrivals",
    description:
      "Sculptural stackable rings with organic texture. Wear alone or layered.",
    handle: "chunky-textured-stack-rings",
    image: IMG.rings,
    withSize: true,
    variants: [
      {
        title: "Gold / 6",
        sku: "LUSH-RNG-STACK-G6",
        finish: "Gold",
        size: "6",
        price: 12000,
      },
      {
        title: "Gold / 7",
        sku: "LUSH-RNG-STACK-G7",
        finish: "Gold",
        size: "7",
        price: 12000,
      },
      {
        title: "Silver / 7",
        sku: "LUSH-RNG-STACK-S7",
        finish: "Silver",
        size: "7",
        price: 11500,
      },
      {
        title: "Mixed / Adjustable",
        sku: "LUSH-RNG-STACK-MIX",
        finish: "Mixed",
        size: "Adjustable",
        price: 13500,
      },
    ],
  },
  {
    title: "Lumen Pendant Necklace",
    category: "Necklaces",
    collection: "gift-edit",
    description:
      "A luminous pendant on a fine chain — soft enough for daily wear, sharp enough for gifts.",
    handle: "lumen-pendant-necklace",
    image: IMG.necklace,
    variants: [
      {
        title: "Gold",
        sku: "LUSH-NCK-LUMEN-GOLD",
        finish: "Gold",
        price: 22000,
      },
      {
        title: "Silver",
        sku: "LUSH-NCK-LUMEN-SILVER",
        finish: "Silver",
        price: 20500,
      },
    ],
  },
  {
    title: "Aura Cuff Bracelet",
    category: "Bracelets",
    description:
      "Open cuff with a brushed finish. Effortless unisex accessory.",
    handle: "aura-cuff-bracelet",
    image: IMG.bracelet,
    withSize: true,
    variants: [
      {
        title: "Gold / One Size",
        sku: "LUSH-BRC-AURA-GOLD",
        finish: "Gold",
        size: "One Size",
        price: 16000,
      },
      {
        title: "Silver / One Size",
        sku: "LUSH-BRC-AURA-SILVER",
        finish: "Silver",
        size: "One Size",
        price: 15500,
      },
    ],
  },
  {
    title: "Golden Hour Gift Set",
    category: "Gift Sets",
    collection: "gift-edit",
    description: "Curated earrings + bracelet duo, gift-ready.",
    handle: "golden-hour-gift-set",
    image: IMG.gift,
    variants: [
      { title: "Gold", sku: "LUSH-GIFT-GOLDEN", finish: "Gold", price: 32000 },
      {
        title: "Mixed",
        sku: "LUSH-GIFT-GOLDEN-MIX",
        finish: "Mixed",
        price: 33500,
      },
    ],
  },
  {
    title: "Orbit Hoop Earrings",
    category: "Earrings",
    description: "Medium polished hoops with a clean orbit silhouette.",
    handle: "orbit-hoop-earrings",
    image: IMG.set,
    variants: [
      {
        title: "Gold",
        sku: "LUSH-EAR-ORBIT-GOLD",
        finish: "Gold",
        price: 9800,
      },
      {
        title: "Silver",
        sku: "LUSH-EAR-ORBIT-SILVER",
        finish: "Silver",
        price: 9200,
      },
    ],
  },
  {
    title: "Noir Signet Ring",
    category: "Rings",
    description: "Bold signet with a soft matte face.",
    handle: "noir-signet-ring",
    image: IMG.rings,
    withSize: true,
    variants: [
      {
        title: "Gold / 7",
        sku: "LUSH-RNG-NOIR-G7",
        finish: "Gold",
        size: "7",
        price: 14500,
      },
      {
        title: "Gold / 8",
        sku: "LUSH-RNG-NOIR-G8",
        finish: "Gold",
        size: "8",
        price: 14500,
      },
      {
        title: "Silver / 8",
        sku: "LUSH-RNG-NOIR-S8",
        finish: "Silver",
        size: "8",
        price: 13800,
      },
    ],
  },
  {
    title: "Cascade Layer Necklace",
    category: "Necklaces",
    collection: "new-arrivals",
    description: "Two-layer cascade chain that sits close to the collarbone.",
    handle: "cascade-layer-necklace",
    image: IMG.necklace,
    variants: [
      {
        title: "Gold",
        sku: "LUSH-NCK-CASCADE-GOLD",
        finish: "Gold",
        price: 19800,
      },
      {
        title: "Mixed",
        sku: "LUSH-NCK-CASCADE-MIX",
        finish: "Mixed",
        price: 21000,
      },
    ],
  },
]

export default async function seedLush({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  const { data: stores } = await query.graph({
    entity: "store",
    fields: ["id", "name", "supported_currencies.*"],
  })
  const store = stores[0]
  if (store) {
    await updateStoresWorkflow(container).run({
      input: {
        selector: { id: store.id },
        update: {
          name: "Lush Accessories",
          supported_currencies: [{ currency_code: "ngn", is_default: true }],
        },
      },
    })
    logger.info("Updated store to Lush Accessories / NGN")
  }

  const { data: regions } = await query.graph({
    entity: "region",
    fields: ["id", "name", "currency_code", "countries.*", "payment_providers.*"],
  })
  const region =
    regions.find((r) =>
      r.countries?.some((c) => c?.iso_2 === "ng")
    ) || regions[0]

  if (region) {
    await updateRegionsWorkflow(container).run({
      input: {
        selector: { id: region.id },
        update: {
          name: "Nigeria",
          currency_code: "ngn",
          payment_providers: [
            "pp_system_default",
            "pp_paystack_paystack",
            "pp_cod_cod",
            "pp_bank-transfer_bank-transfer",
            "pp_whatsapp_whatsapp",
          ],
          metadata: {
            whatsapp_url: "https://wa.me/message/65E6TRAWCOOKC1",
            walk_in_address: "13, Oyatogun",
            bank_transfer_note:
              "Transfer to the account details shared after order confirmation.",
          },
        },
      },
    })
    logger.info(`Updated region ${region.id} for Nigeria payments`)
  }

  const { data: salesChannels } = await query.graph({
    entity: "sales_channel",
    fields: ["id", "name"],
  })
  const salesChannel = salesChannels[0]
  if (!salesChannel) {
    throw new Error("No sales channel found. Run medusa db:migrate first.")
  }

  const { data: shippingProfiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  })
  const shippingProfile = shippingProfiles[0]

  const { data: apiKeys } = await query.graph({
    entity: "api_key",
    fields: ["id", "token", "type", "title"],
  })
  const publishable = apiKeys.find((k) => k.type === "publishable")
  if (publishable?.token) {
    logger.info(`Publishable API key: ${publishable.token}`)
  }

  // Categories
  const wantedCats = ["Earrings", "Rings", "Necklaces", "Bracelets", "Gift Sets"]
  const { data: existingCats } = await query.graph({
    entity: "product_category",
    fields: ["id", "name"],
  })
  const missingCats = wantedCats.filter(
    (name) => !existingCats.some((c) => c.name === name)
  )
  if (missingCats.length) {
    await createProductCategoriesWorkflow(container).run({
      input: {
        product_categories: missingCats.map((name) => ({
          name,
          is_active: true,
        })),
      },
    })
  }
  const { data: categories } = await query.graph({
    entity: "product_category",
    fields: ["id", "name"],
  })
  const catId = (name: string) => categories.find((c) => c.name === name)!.id

  // Collections
  for (const col of [
    { title: "New Arrivals", handle: "new-arrivals" },
    { title: "Gift Edit", handle: "gift-edit" },
  ]) {
    const { data: existing } = await query.graph({
      entity: "product_collection",
      fields: ["id", "handle"],
      filters: { handle: col.handle },
    })
    if (!existing.length) {
      await createCollectionsWorkflow(container).run({
        input: { collections: [col] },
      })
    }
  }
  const { data: collections } = await query.graph({
    entity: "product_collection",
    fields: ["id", "handle"],
  })
  const colId = (handle?: string) =>
    handle ? collections.find((c) => c.handle === handle)?.id : undefined

  const { data: existingProducts } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
  })
  const existingHandles = new Set(existingProducts.map((p) => p.handle))

  const toCreate = PRODUCTS.filter((p) => !existingHandles.has(p.handle))
  if (!toCreate.length) {
    logger.info("All Lush products already exist. Seed complete.")
    return
  }

  await createProductsWorkflow(container).run({
    input: {
      products: toCreate.map((p) => ({
        title: p.title,
        category_ids: [catId(p.category)],
        collection_id: colId(p.collection),
        description: p.description,
        handle: p.handle,
        weight: 40,
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfile?.id,
        images: [{ url: p.image }],
        options: p.withSize
          ? [
              { title: "Finish", values: ["Gold", "Silver", "Mixed"] },
              {
                title: "Size",
                values: ["One Size", "6", "7", "8", "Adjustable"],
              },
            ]
          : [{ title: "Finish", values: ["Gold", "Silver", "Mixed"] }],
        variants: p.variants.map((v) => ({
          title: v.title,
          sku: v.sku,
          options: (p.withSize
            ? { Finish: v.finish, Size: v.size || "One Size" }
            : { Finish: v.finish }) as Record<string, string>,
          prices: [{ amount: v.price, currency_code: "ngn" }],
        })),
        sales_channels: [{ id: salesChannel.id }],
      })),
    },
  })

  const { data: stockLocations } = await query.graph({
    entity: "stock_location",
    fields: ["id"],
  })
  const location = stockLocations[0]
  if (location) {
    const { data: inventoryItems } = await query.graph({
      entity: "inventory_item",
      fields: ["id"],
    })
    await createInventoryLevelsWorkflow(container).run({
      input: {
        inventory_levels: inventoryItems.map((item) => ({
          location_id: location.id,
          stocked_quantity: 50,
          inventory_item_id: item.id,
        })),
      },
    })
  }

  logger.info(`Created ${toCreate.length} Lush products.`)
  if (publishable?.token) {
    logger.info(`Publishable API key: ${publishable.token}`)
  }
}
