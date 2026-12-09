import { clx } from "@modules/common/components/ui"

import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return <div className="h-9 w-32 animate-pulse bg-[#ebe3d6]" />
  }

  return (
    <div className="flex flex-col text-[#1A1612]">
      <span
        className={clx("font-display text-2xl", {
          "text-[#C4A574]": selectedPrice.price_type === "sale",
        })}
      >
        {!variant && (
          <span className="mr-1 text-sm tracking-wide text-[#1A1612]/45">
            From
          </span>
        )}
        <span
          data-testid="product-price"
          data-value={selectedPrice.calculated_price_number}
        >
          {selectedPrice.calculated_price}
        </span>
      </span>
      {selectedPrice.price_type === "sale" && (
        <p className="mt-1 text-sm text-[#1A1612]/45">
          <span
            className="line-through"
            data-testid="original-product-price"
            data-value={selectedPrice.original_price_number}
          >
            {selectedPrice.original_price}
          </span>
          <span className="ml-2 text-[#C4A574]">
            −{selectedPrice.percentage_diff}%
          </span>
        </p>
      )}
    </div>
  )
}
