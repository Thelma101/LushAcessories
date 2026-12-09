import LocalizedClientLink from "@modules/common/components/localized-client-link"
import StoreLogo from "@modules/common/components/store-logo"
import ChevronDown from "@modules/common/icons/chevron-down"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative w-full bg-[#F7F3EC] small:min-h-screen">
      <div className="h-16 border-b border-[#1A1612]/1 bg-[#F7F3EC]">
        <nav className="content-container flex h-full items-center justify-between">
          <LocalizedClientLink
            href="/cart"
            className="flex flex-1 basis-0 items-center gap-x-2 text-[11px] uppercase tracking-[0.18em] text-[#1A1612]/6 transition hover:text-[#C4A574]"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="mt-px hidden small:block">Back to bag</span>
            <span className="mt-px block small:hidden">Back</span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="inline-flex items-center transition hover:opacity-90"
            data-testid="store-link"
            aria-label="Lush Accessories home"
          >
            <StoreLogo size={40} />
          </LocalizedClientLink>
          <div className="flex-1 basis-0" />
        </nav>
      </div>
      <div className="relative" data-testid="checkout-container">
        {children}
      </div>
    </div>
  )
}
