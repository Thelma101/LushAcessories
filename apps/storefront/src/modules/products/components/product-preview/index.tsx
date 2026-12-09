import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"
import WishlistButton from "@modules/wishlist/components/wishlist-button"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <div className="group relative" data-testid="product-wrapper">
      <div className="absolute right-3 top-3 z-10">
        <WishlistButton
          id={product.id!}
          handle={product.handle!}
          title={product.title!}
          thumbnail={product.thumbnail}
          className="bg-[#F7F3EC]/92 text-[#1A1612] opacity-100 backdrop-blur-sm transition small:opacity-0 small:group-hover:opacity-100"
        />
      </div>
      <LocalizedClientLink
        href={`/products/${product.handle}`}
        className="block"
      >
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          alt={product.title}
          size="full"
          isFeatured={isFeatured}
        />
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <p
              className="font-display text-base leading-snug text-[#1A1612] small:text-lg"
              data-testid="product-title"
            >
              {product.title}
            </p>
          </div>
          <div className="shrink-0 pt-1 text-sm tracking-wide text-[#1A1612]/65">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
      </LocalizedClientLink>
    </div>
  )
}
