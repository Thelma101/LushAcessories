import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  return (
    <div className="min-h-[70vh] py-10 small:py-16">
      <div className="content-container" data-testid="cart-container">
        {cart?.items?.length ? (
          <>
            <div className="mb-10">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
                Your selection
              </p>
              <h1 className="mt-2 font-display text-4xl text-[#1A1612]">Bag</h1>
            </div>
            <div className="grid grid-cols-1 gap-10 small:grid-cols-[1fr_340px] small:gap-16">
              <div className="flex flex-col gap-6">
                {!customer ? <SignInPrompt /> : null}
                <ItemsTemplate cart={cart} />
              </div>
              <div className="relative">
                <div className="sticky top-28 border border-[#1A1612]/1 bg-[#F7F3EC] p-6 small:p-8">
                  {cart.region ? <Summary cart={cart} /> : null}
                </div>
              </div>
            </div>
          </>
        ) : (
          <EmptyCartMessage />
        )}
      </div>
    </div>
  )
}

export default CartTemplate
