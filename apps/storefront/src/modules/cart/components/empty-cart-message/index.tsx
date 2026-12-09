import LocalizedClientLink from "@modules/common/components/localized-client-link"

const EmptyCartMessage = () => {
  return (
    <div
      className="flex min-h-[50vh] flex-col items-start justify-center py-20"
      data-testid="empty-cart-message"
    >
      <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
        Bag
      </p>
      <h1 className="mt-3 font-display text-4xl text-[#1A1612]">
        Nothing here yet
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1A1612]/6">
        Your bag is empty. Explore the collection and find the piece that
        finishes the look.
      </p>
      <LocalizedClientLink
        href="/store"
        className="mt-8 inline-flex bg-[#1A1612] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition hover:bg-[#C4A574] hover:text-[#0F0E0C]"
      >
        Continue shopping
      </LocalizedClientLink>
    </div>
  )
}

export default EmptyCartMessage
