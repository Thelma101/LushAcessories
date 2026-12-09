import { Metadata } from "next"
import {
  BUSINESS_NUMBER,
  STORE_ADDRESS,
  WHATSAPP_URL,
} from "@lib/util/site"

export const metadata: Metadata = {
  title: "Visit the Shop",
  description: "Find Lush Accessories at 13, Oyatogun Street, Ogba, Lagos.",
}

export default function VisitStorePage() {
  const mapsQuery = encodeURIComponent(STORE_ADDRESS)

  return (
    <div className="content-container py-16">
      <p className="text-xs tracking-[0.25em] uppercase text-[#C4A574]">
        Walk-in
      </p>
      <h1 className="mt-2 font-display text-4xl text-[#1A1612]">
        Visit Lush Accessories
      </h1>
      <p className="mt-3 max-w-xl text-[#1A1612]/65">
        Come try pieces in person. Same collection you see on Instagram — with
        styling help on the floor. {BUSINESS_NUMBER}.
      </p>

      <div className="mt-12 grid gap-8 small:grid-cols-2">
        <div className="border border-[#1A1612]/10 bg-white/50 p-8">
          <h2 className="font-display text-2xl">Address</h2>
          <p className="mt-3 text-lg text-[#1A1612]">{STORE_ADDRESS}</p>
          <p className="mt-1 text-sm text-[#1A1612]/60">Lagos, Nigeria</p>

          <h2 className="mt-8 font-display text-2xl">Hours</h2>
          <p className="mt-3 text-sm text-[#1A1612]/70">
            Mon–Sat · 10:00 – 18:00
            <br />
            Sunday · by appointment
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="bg-[#1A1612] px-5 py-3 text-sm text-[#F7F3EC]"
            >
              Open in Google Maps
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="border border-[#1A1612]/25 px-5 py-3 text-sm"
            >
              Message before you come
            </a>
          </div>
        </div>

        <div className="min-h-[320px] overflow-hidden border border-[#1A1612]/10 bg-[#efe8dc]">
          <iframe
            title="Lush Accessories location map"
            className="h-full min-h-[320px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://maps.google.com/maps?q=${mapsQuery}&z=15&output=embed`}
          />
        </div>
      </div>
    </div>
  )
}
