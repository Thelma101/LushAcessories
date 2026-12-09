import { MedusaContainer } from "@medusajs/framework"
import { DEFAULT_REGION_STORE_POLICIES } from "../lib/region-store-policies"
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createApiKeysWorkflow,
  createCollectionsWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductOptionsWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createStoresWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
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
  gift:
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
  set: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=80",
}

export default async function initial_data_seed({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const link = container.resolve(ContainerRegistrationKeys.LINK)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const fulfillmentModuleService = container.resolve(
    ModuleRegistrationName.FULFILLMENT
  )

  const countries = ["ng"]

  logger.info("Seeding Lush Accessories store data...")
  const {
    result: [defaultSalesChannel],
  } = await createSalesChannelsWorkflow(container).run({
    input: {
      salesChannelsData: [
        {
          name: "Lush Online",
          description: "Nigeria e-commerce channel",
        },
      ],
    },
  })

  const {
    result: [publishableApiKey],
  } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        {
          title: "Storefront Publishable Key",
          type: "publishable",
          created_by: "",
        },
      ],
    },
  })

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel.id],
    },
  })

  await createStoresWorkflow(container).run({
    input: {
      stores: [
        {
          name: "Lush Accessories",
          supported_currencies: [
            {
              currency_code: "ngn",
              is_default: true,
            },
          ],
          default_sales_channel_id: defaultSalesChannel.id,
        },
      ],
    },
  })

  logger.info("Seeding Nigeria region...")
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "Nigeria",
          currency_code: "ngn",
          countries,
          payment_providers: [
            "pp_system_default",
            "pp_paystack_paystack",
            "pp_cod_cod",
            "pp_bank-transfer_bank-transfer",
            "pp_whatsapp_whatsapp",
          ],
          metadata: {
            ...DEFAULT_REGION_STORE_POLICIES,
            whatsapp_url: "https://wa.me/message/65E6TRAWCOOKC1",
            walk_in_address: "13, Oyatogun",
            bank_transfer_note:
              "Transfer to the account details shared after order confirmation. Orders ship after payment verification.",
          },
        },
      ],
    },
  })
  const region = regionResult[0]

  await createTaxRegionsWorkflow(container).run({
    input: countries.map((country_code) => ({
      country_code,
      provider_id: "tp_system",
    })),
  })

  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "Lush Walk-in Shop",
          address: {
            city: "Lagos",
            country_code: "NG",
            address_1: "13, Oyatogun",
          },
        },
      ],
    },
  })
  const stockLocation = stockLocationResult[0]

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_provider_id: "manual_manual",
    },
  })

  const { data: shippingProfileResult } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  })
  const shippingProfile = shippingProfileResult[0]

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "Nigeria delivery",
    type: "shipping",
    service_zones: [
      {
        name: "Nigeria",
        geo_zones: [
          {
            country_code: "ng",
            type: "country",
          },
        ],
      },
    ],
  })

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_set_id: fulfillmentSet.id,
    },
  })

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Lagos & nearby",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard",
          description: "2–4 business days within Lagos metro.",
          code: "ng-standard",
        },
        prices: [
          {
            currency_code: "ngn",
            amount: 2500,
          },
          {
            region_id: region.id,
            amount: 2500,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
      {
        name: "Nationwide express",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Express",
          description: "Priority dispatch across Nigeria.",
          code: "ng-express",
        },
        prices: [
          {
            currency_code: "ngn",
            amount: 5500,
          },
          {
            region_id: region.id,
            amount: 5500,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
      {
        name: "Store pickup",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Pickup",
          description: "Collect at 13, Oyatogun.",
          code: "ng-pickup",
        },
        prices: [
          {
            currency_code: "ngn",
            amount: 0,
          },
          {
            region_id: region.id,
            amount: 0,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
    ],
  })

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel.id],
    },
  })

  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: [
        { name: "Earrings", is_active: true },
        { name: "Rings", is_active: true },
        { name: "Necklaces", is_active: true },
        { name: "Bracelets", is_active: true },
        { name: "Gift Sets", is_active: true },
      ],
    },
  })

  const cat = (name: string) =>
    categoryResult.find((c) => c.name === name)!.id

  const { result: productOptionsResult } = await createProductOptionsWorkflow(
    container
  ).run({
    input: {
      product_options: [
        {
          title: "Finish",
          values: ["Gold", "Silver", "Mixed"],
        },
        {
          title: "Size",
          values: ["One Size", "6", "7", "8", "Adjustable"],
        },
      ],
    },
  })
  const finishOption = productOptionsResult.find((o) => o.title === "Finish")!
  const sizeOption = productOptionsResult.find((o) => o.title === "Size")!

  await createCollectionsWorkflow(container).run({
    input: {
      collections: [
        {
          title: "New Arrivals",
          handle: "new-arrivals",
        },
        {
          title: "Gift Edit",
          handle: "gift-edit",
        },
      ],
    },
  })

  const { data: collections } = await query.graph({
    entity: "product_collection",
    fields: ["id", "handle"],
  })
  const newArrivals = collections.find((c) => c.handle === "new-arrivals")
  const giftEdit = collections.find((c) => c.handle === "gift-edit")

  const ngn = (amount: number) => [{ amount, currency_code: "ngn" }]

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Teardrop Crystal Drop Earrings",
          category_ids: [cat("Earrings")],
          collection_id: newArrivals?.id,
          description:
            "Statement teardrop earrings with crystal facets — made to catch light from every angle. Unisex-friendly glamour for evenings out.",
          handle: "teardrop-crystal-earrings",
          weight: 40,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.earrings }],
          options: [{ id: finishOption.id }],
          variants: [
            {
              title: "Gold",
              sku: "LUSH-EAR-TEAR-GOLD",
              options: { Finish: "Gold" },
              prices: ngn(18500),
            },
            {
              title: "Silver",
              sku: "LUSH-EAR-TEAR-SILVER",
              options: { Finish: "Silver" },
              prices: ngn(17500),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
        {
          title: "Chunky Textured Stack Rings",
          category_ids: [cat("Rings")],
          collection_id: newArrivals?.id,
          description:
            "Sculptural stackable rings with organic texture. Wear alone or layered — designed for everyday polish.",
          handle: "chunky-textured-stack-rings",
          weight: 35,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.rings }],
          options: [{ id: finishOption.id }, { id: sizeOption.id }],
          variants: [
            {
              title: "Gold / 6",
              sku: "LUSH-RNG-STACK-G6",
              options: { Finish: "Gold", Size: "6" },
              prices: ngn(12000),
            },
            {
              title: "Gold / 7",
              sku: "LUSH-RNG-STACK-G7",
              options: { Finish: "Gold", Size: "7" },
              prices: ngn(12000),
            },
            {
              title: "Silver / 7",
              sku: "LUSH-RNG-STACK-S7",
              options: { Finish: "Silver", Size: "7" },
              prices: ngn(11500),
            },
            {
              title: "Mixed / Adjustable",
              sku: "LUSH-RNG-STACK-MIX",
              options: { Finish: "Mixed", Size: "Adjustable" },
              prices: ngn(13500),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
        {
          title: "Lumen Pendant Necklace",
          category_ids: [cat("Necklaces")],
          collection_id: giftEdit?.id,
          description:
            "A luminous pendant on a fine chain — soft enough for daily wear, sharp enough for gifts.",
          handle: "lumen-pendant-necklace",
          weight: 45,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.necklace }],
          options: [{ id: finishOption.id }],
          variants: [
            {
              title: "Gold",
              sku: "LUSH-NCK-LUMEN-GOLD",
              options: { Finish: "Gold" },
              prices: ngn(22000),
            },
            {
              title: "Silver",
              sku: "LUSH-NCK-LUMEN-SILVER",
              options: { Finish: "Silver" },
              prices: ngn(20500),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
        {
          title: "Aura Cuff Bracelet",
          category_ids: [cat("Bracelets")],
          description:
            "Open cuff with a brushed finish. Effortless unisex accessory that frames the wrist without bulk.",
          handle: "aura-cuff-bracelet",
          weight: 50,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.bracelet }],
          options: [{ id: finishOption.id }, { id: sizeOption.id }],
          variants: [
            {
              title: "Gold / One Size",
              sku: "LUSH-BRC-AURA-GOLD",
              options: { Finish: "Gold", Size: "One Size" },
              prices: ngn(16000),
            },
            {
              title: "Silver / One Size",
              sku: "LUSH-BRC-AURA-SILVER",
              options: { Finish: "Silver", Size: "One Size" },
              prices: ngn(15500),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
        {
          title: "Golden Hour Gift Set",
          category_ids: [cat("Gift Sets")],
          collection_id: giftEdit?.id,
          description:
            "Curated earrings + bracelet duo, gift-ready. Perfect when you want one decision that feels thoughtful.",
          handle: "golden-hour-gift-set",
          weight: 120,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.gift }, { url: IMG.set }],
          options: [{ id: finishOption.id }],
          variants: [
            {
              title: "Gold",
              sku: "LUSH-GIFT-GOLDEN",
              options: { Finish: "Gold" },
              prices: ngn(32000),
            },
            {
              title: "Mixed",
              sku: "LUSH-GIFT-GOLDEN-MIX",
              options: { Finish: "Mixed" },
              prices: ngn(33500),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
        {
          title: "Orbit Hoop Earrings",
          category_ids: [cat("Earrings")],
          description:
            "Medium polished hoops with a clean orbit silhouette — everyday essentials elevated.",
          handle: "orbit-hoop-earrings",
          weight: 30,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.set }],
          options: [{ id: finishOption.id }],
          variants: [
            {
              title: "Gold",
              sku: "LUSH-EAR-ORBIT-GOLD",
              options: { Finish: "Gold" },
              prices: ngn(9800),
            },
            {
              title: "Silver",
              sku: "LUSH-EAR-ORBIT-SILVER",
              options: { Finish: "Silver" },
              prices: ngn(9200),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
        {
          title: "Noir Signet Ring",
          category_ids: [cat("Rings")],
          description:
            "Bold signet with a soft matte face. A modern classic for him, her, or anyone who likes a strong hand.",
          handle: "noir-signet-ring",
          weight: 40,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.rings }],
          options: [{ id: finishOption.id }, { id: sizeOption.id }],
          variants: [
            {
              title: "Gold / 7",
              sku: "LUSH-RNG-NOIR-G7",
              options: { Finish: "Gold", Size: "7" },
              prices: ngn(14500),
            },
            {
              title: "Gold / 8",
              sku: "LUSH-RNG-NOIR-G8",
              options: { Finish: "Gold", Size: "8" },
              prices: ngn(14500),
            },
            {
              title: "Silver / 8",
              sku: "LUSH-RNG-NOIR-S8",
              options: { Finish: "Silver", Size: "8" },
              prices: ngn(13800),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
        {
          title: "Cascade Layer Necklace",
          category_ids: [cat("Necklaces")],
          collection_id: newArrivals?.id,
          description:
            "Two-layer cascade chain that sits close to the collarbone. Minimal drama, maximum finish.",
          handle: "cascade-layer-necklace",
          weight: 48,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          images: [{ url: IMG.necklace }],
          options: [{ id: finishOption.id }],
          variants: [
            {
              title: "Gold",
              sku: "LUSH-NCK-CASCADE-GOLD",
              options: { Finish: "Gold" },
              prices: ngn(19800),
            },
            {
              title: "Mixed",
              sku: "LUSH-NCK-CASCADE-MIX",
              options: { Finish: "Mixed" },
              prices: ngn(21000),
            },
          ],
          sales_channels: [{ id: defaultSalesChannel.id }],
        },
      ],
    },
  })

  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id"],
  })

  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryItems.map((item) => ({
        location_id: stockLocation.id,
        stocked_quantity: 50,
        inventory_item_id: item.id,
      })),
    },
  })

  logger.info(
    `Lush Accessories seed complete. Publishable key: ${publishableApiKey.token}`
  )
}
