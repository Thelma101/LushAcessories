import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Checkout",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <div className="content-container grid grid-cols-1 gap-10 py-10 small:grid-cols-[1fr_380px] small:gap-16 small:py-16">
      <div>
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
          Secure checkout
        </p>
        <h1 className="mt-2 mb-8 font-display text-3xl text-[#1A1612] small:text-4xl">
          Complete your order
        </h1>
        <PaymentWrapper cart={cart}>
          <CheckoutForm cart={cart} customer={customer} />
        </PaymentWrapper>
      </div>
      <div className="border border-[#1A1612]/1 bg-[#efe8dc]/50 p-6 small:sticky small:top-28 small:self-start small:p-8">
        <CheckoutSummary cart={cart} />
      </div>
    </div>
  )
}
