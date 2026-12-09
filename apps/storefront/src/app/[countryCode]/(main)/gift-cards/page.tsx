import { Metadata } from "next"
import { WHATSAPP_URL } from "@lib/util/site"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "Gift Cards",
  description: "Send a Lush Accessories gift card across Nigeria.",
}

const tiers = [
  { label: "₦10,000", note: "Everyday polish" },
  { label: "₦25,000", note: "Hero piece territory" },
  { label: "₦50,000", note: "Full gift edit" },
]

export default function GiftCardsPage() {
  return (
    <div className="content-container py-16">
      <p className="text-xs tracking-[0.25em] uppercase text-[#C4A574]">Gifting</p>
      <h1 className="mt-2 font-display text-4xl text-[#1A1612]">Gift cards</h1>
      <p className="mt-3 max-w-xl text-[#1A1612]/65">
        Let them choose the finish. Digital gift cards are issued after payment
        confirmation — online, bank transfer, or WhatsApp assist.
      </p>

      <div className="mt-12 grid gap-4 small:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.label}
            className="border border-[#1A1612]/10 bg-[linear-gradient(160deg,#0F0E0C,#2a241c)] p-8 text-[#F7F3EC]"
          >
            <p className="font-display text-3xl text-[#C4A574]">{tier.label}</p>
            <p className="mt-2 text-sm text-[#F7F3EC]/65">{tier.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <LocalizedClientLink
          href="/store"
          className="bg-[#C4A574] px-6 py-3 text-sm font-medium text-[#0F0E0C]"
        >
          Shop gift sets instead
        </LocalizedClientLink>
        <a
          href={`${WHATSAPP_URL}`}
          target="_blank"
          rel="noreferrer"
          className="border border-[#1A1612]/25 px-6 py-3 text-sm text-[#1A1612]"
        >
          Request a gift card on WhatsApp
        </a>
      </div>
    </div>
  )
}
