import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import { HttpTypes } from "@medusajs/types"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  return (
    <div className="flex w-full flex-col gap-6">
      <div>
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
          Summary
        </p>
        <h2 className="mt-2 font-display text-2xl text-[#1A1612]">In your bag</h2>
      </div>
      <ItemsPreviewTemplate cart={cart} />
      <div className="border-t border-[#1A1612]/1 pt-4">
        <CartTotals totals={cart} />
      </div>
      <DiscountCode cart={cart} />
      <p className="text-[11px] leading-relaxed text-[#1A1612]/45">
        Nigeria shipping · Paystack, transfer, COD, or WhatsApp assist
      </p>
    </div>
  )
}

export default CheckoutSummary
