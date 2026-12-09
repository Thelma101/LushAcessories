import React, { Suspense } from "react"

import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import WishlistButton from "@modules/wishlist/components/wishlist-button"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
      <div className="border-b border-[#1A1612]/08">
        <div className="content-container flex items-center justify-between py-4 text-[10px] uppercase tracking-[0.2em] text-[#1A1612]/45">
          <div className="flex flex-wrap items-center gap-2">
            <LocalizedClientLink href="/store" className="hover:text-[#C4A574]">
              Shop
            </LocalizedClientLink>
            <span>/</span>
            {product.collection ? (
              <>
                <LocalizedClientLink
                  href={`/collections/${product.collection.handle}`}
                  className="hover:text-[#C4A574]"
                >
                  {product.collection.title}
                </LocalizedClientLink>
                <span>/</span>
              </>
            ) : null}
            <span className="text-[#1A1612]/7">{product.title}</span>
          </div>
          <WishlistButton
            id={product.id}
            handle={product.handle!}
            title={product.title!}
            thumbnail={product.thumbnail}
            className="text-[#1A1612]"
          />
        </div>
      </div>

      <div
        className="content-container grid grid-cols-1 gap-10 py-8 small:grid-cols-12 small:gap-12 small:py-14"
        data-testid="product-container"
      >
        <div className="small:col-span-7">
          <VariantImageGallery product={product} />
        </div>

        <div className="flex flex-col gap-8 small:col-span-5 small:sticky small:top-28 small:self-start">
          <ProductInfo product={product} />
          <ProductActions product={product} region={region} />
          <ProductTabs product={product} />
          <div className="border-t border-[#1A1612]/1 pt-6 text-sm text-[#1A1612]/55">
            <p>Paystack · Bank transfer · Pay on delivery · WhatsApp assist</p>
            <p className="mt-2">Ships Nigeria-wide · Free pickup in Ogba</p>
          </div>
        </div>
      </div>

      <div
        className="border-t border-[#1A1612]/08 bg-[#efe8dc]/40"
        data-testid="related-products-container"
      >
        <div className="content-container py-16 small:py-24">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
            Continue
          </p>
          <h2 className="mt-2 font-display text-3xl text-[#1A1612]">
            You may also like
          </h2>
          <div className="mt-10">
            <Suspense fallback={<SkeletonRelatedProducts />}>
              <RelatedProducts product={product} countryCode={countryCode} />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductTemplate
