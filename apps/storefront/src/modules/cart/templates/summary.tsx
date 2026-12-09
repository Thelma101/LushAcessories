"use client"

import CartTotals from "@modules/common/components/cart-totals"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col gap-y-5">
      <h2 className="font-display text-2xl text-[#1A1612]">Order summary</h2>
      <DiscountCode cart={cart} />
      <div className="border-t border-[#1A1612]/1 pt-4">
        <CartTotals totals={cart} />
      </div>
      <LocalizedClientLink
        href={"/checkout?step=" + step}
        data-testid="checkout-button"
        className="flex h-12 w-full items-center justify-center bg-[#1A1612] text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition hover:bg-[#C4A574] hover:text-[#0F0E0C]"
      >
        Checkout
      </LocalizedClientLink>
      <p className="text-center text-[11px] leading-relaxed text-[#1A1612]/45">
        Paystack · Transfer · COD · WhatsApp
      </p>
    </div>
  )
}

export default Summary
