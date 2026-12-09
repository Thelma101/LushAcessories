/**
 * Upload the Instagram product captures through Medusa's file module (Neon
 * Object Storage in this project) and point each product at the uploaded URLs.
 *   npx medusa exec ./src/scripts/update-product-images.ts
 */
import fs from "fs"
import path from "path"
import type { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"
import { uploadFilesWorkflow } from "@medusajs/medusa/core-flows"

const SOURCE_DIR = path.resolve(process.cwd(), "../storefront/public/products")

const MAP: Record<string, string[]> = {
  "teardrop-crystal-earrings": ["ig-01.jpg"],
  "orbit-hoop-earrings": ["ig-02.jpg"],
  "chunky-textured-stack-rings": ["ig-07.jpg"],
  "aura-cuff-bracelet": ["ig-04.jpg"],
  "lumen-pendant-necklace": ["ig-05.jpg"],
  "golden-hour-gift-set": ["ig-05.jpg", "ig-03.jpg"],
  "noir-signet-ring": ["ig-08.jpg"],
  "cascade-layer-necklace": ["ig-09.jpg"],
}

export default async function updateProductImages({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const productModule = container.resolve(Modules.PRODUCT)

  const fileNames = [...new Set(Object.values(MAP).flat())]
  const { result: uploaded } = await uploadFilesWorkflow(container).run({
    input: {
      files: fileNames.map((name) => ({
        filename: `products/${name}`,
        mimeType: "image/jpeg",
        content: fs.readFileSync(path.join(SOURCE_DIR, name)).toString("base64"),
        access: "public" as const,
      })),
    },
  })

  const urlByName = new Map(fileNames.map((name, i) => [name, uploaded[i].url]))
  for (const [name, url] of urlByName) {
    logger.info(`Uploaded ${name} -> ${url}`)
  }

  const products = await productModule.listProducts({}, { take: 100 })

  for (const product of products) {
    const names = product.handle ? MAP[product.handle] : undefined
    if (!names?.length) continue

    const urls = names.map((n) => urlByName.get(n)!)
    await productModule.updateProducts(product.id, {
      thumbnail: urls[0],
      images: urls.map((url) => ({ url })),
    })
    logger.info(`Updated images for ${product.handle}`)
  }

  logger.info("Product image upload complete")
}
