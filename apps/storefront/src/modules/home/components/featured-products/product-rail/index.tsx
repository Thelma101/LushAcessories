import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts?.length) {
    return null
  }

  return (
    <div className="content-container py-16 small:py-24">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
            Collection
          </p>
          <h2 className="mt-2 font-display text-3xl text-[#1A1612] small:text-4xl">
            {collection.title}
          </h2>
        </div>
        <LocalizedClientLink
          href={`/collections/${collection.handle}`}
          className="text-[11px] uppercase tracking-[0.22em] text-[#1A1612]/5 transition hover:text-[#C4A574]"
        >
          View all →
        </LocalizedClientLink>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 small:grid-cols-3 small:gap-x-6 small:gap-y-16">
        {pricedProducts.map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </div>
  )
}
