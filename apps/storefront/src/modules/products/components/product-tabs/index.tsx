"use client"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Details",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "Shipping & returns",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full border-t border-[#1A1612]/1 pt-2">
      <Accordion type="multiple">
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  return (
    <div className="py-5 text-sm text-[#1A1612]/65">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-4">
        <div>
          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#1A1612]/4">
            Material
          </dt>
          <dd className="mt-1">{product.material || "Fashion jewelry finish"}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#1A1612]/4">
            Origin
          </dt>
          <dd className="mt-1">{product.origin_country || "Nigeria"}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#1A1612]/4">
            Type
          </dt>
          <dd className="mt-1">{product.type?.value || "Accessory"}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.18em] text-[#1A1612]/4">
            Weight
          </dt>
          <dd className="mt-1">
            {product.weight ? `${product.weight} g` : "Lightweight"}
          </dd>
        </div>
      </dl>
    </div>
  )
}

const ShippingInfoTab = () => {
  return (
    <div className="space-y-5 py-5 text-sm leading-relaxed text-[#1A1612]/65">
      <div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#1A1612]/4">
          Delivery
        </p>
        <p className="mt-1">
          Lagos metro in 2–4 business days. Nationwide express available.
          Free pickup at 13, Oyatogun Street, Ogba.
        </p>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#1A1612]/4">
          Exchanges
        </p>
        <p className="mt-1">
          Wrong finish or size? Message us on WhatsApp within 48 hours of
          delivery for a simple exchange.
        </p>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#1A1612]/4">
          Returns
        </p>
        <p className="mt-1">
          Unworn pieces in original condition can be returned within 7 days.
          Gift cards are final sale.
        </p>
      </div>
    </div>
  )
}

export default ProductTabs
