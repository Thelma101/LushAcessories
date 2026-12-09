import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info" className="flex flex-col gap-4">
      {product.collection ? (
        <LocalizedClientLink
          href={`/collections/${product.collection.handle}`}
          className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574] transition hover:text-[#1A1612]"
        >
          {product.collection.title}
        </LocalizedClientLink>
      ) : (
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
          Lush Accessories
        </p>
      )}

      <h1
        className="font-display text-3xl leading-tight text-[#1A1612] small:text-4xl"
        data-testid="product-title"
      >
        {product.title}
      </h1>

      {product.description ? (
        <p
          className="max-w-md text-sm leading-relaxed text-[#1A1612]/62"
          data-testid="product-description"
        >
          {product.description}
        </p>
      ) : null}
    </div>
  )
}

export default ProductInfo
