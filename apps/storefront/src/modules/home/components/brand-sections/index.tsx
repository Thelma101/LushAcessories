import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { IG_PRODUCT_SHOTS, IG_PROFILE } from "@lib/ig-assets"
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  STORE_ADDRESS,
  WHATSAPP_URL,
} from "@lib/util/site"

export default function BrandSections() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-[#0F0E0C] py-24 text-[#F7F3EC] small:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(196,165,116,0.16),transparent_50%)]" />
        <div className="content-container relative z-10 grid gap-12 small:grid-cols-12 small:items-center">
          <div className="small:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
              The house
            </p>
            <h2 className="mt-4 max-w-md font-display text-4xl leading-tight small:text-5xl">
              Statement pieces.
              <br />
              Everyday polish.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F7F3EC]/62">
              Lush Accessories is a unisex jewelry and gift house in Lagos —
              designed for people who want one decisive detail that completes
              the look.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <LocalizedClientLink
                href="/store"
                className="bg-[#C4A574] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#0F0E0C] transition hover:bg-[#d8c09a]"
              >
                Explore collection
              </LocalizedClientLink>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="border border-[#F7F3EC]/28 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition hover:border-[#C4A574] hover:text-[#C4A574]"
              >
                Personal assist
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 small:col-span-6">
            <div className="aspect-[4/5] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IG_PRODUCT_SHOTS[1].src}
                alt={IG_PRODUCT_SHOTS[1].alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-10 aspect-[4/5] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IG_PRODUCT_SHOTS[3].src}
                alt={IG_PRODUCT_SHOTS[3].alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1A1612]/08 bg-[#F7F3EC] py-20 small:py-28">
        <div className="content-container">
          <div className="mb-12 flex flex-col gap-6 small:flex-row small:items-end small:justify-between">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IG_PROFILE}
                alt="Lush Accessories"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
                  Instagram
                </p>
                <h2 className="mt-1 font-display text-3xl text-[#1A1612]">
                  From the atelier feed
                </h2>
              </div>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] uppercase tracking-[0.22em] text-[#1A1612]/55 transition hover:text-[#C4A574]"
            >
              {INSTAGRAM_HANDLE} →
            </a>
          </div>
          <div className="grid grid-cols-2 gap-2 small:grid-cols-4 small:gap-3">
            {IG_PRODUCT_SHOTS.slice(0, 8).map((shot) => (
              <a
                key={shot.src}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden bg-[#e8dfd0]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#1A1612]/08 py-20 small:py-28">
        <div className="content-container grid gap-10 small:grid-cols-2 small:items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
              Walk-in
            </p>
            <h2 className="mt-3 font-display text-3xl text-[#1A1612] small:text-5xl">
              Ogba atelier
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#1A1612]/62">
              Try pieces in person, get styled on the floor, or collect an
              online order.
            </p>
            <p className="mt-6 font-display text-xl text-[#1A1612]">
              {STORE_ADDRESS}
            </p>
            <p className="mt-2 text-sm text-[#1A1612]/5">
              Mon–Sat · 10:00 – 18:00
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LocalizedClientLink
                href="/store/visit"
                className="bg-[#1A1612] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition hover:bg-[#C4A574] hover:text-[#0F0E0C]"
              >
                Directions
              </LocalizedClientLink>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="border border-[#1A1612]/2 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#1A1612] transition hover:border-[#C4A574] hover:text-[#C4A574]"
              >
                Message us
              </a>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden bg-[#e8dfd0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IG_PRODUCT_SHOTS[4].src}
              alt="Lush gift set"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[#1A1612]/08 bg-[#efe8dc] py-16">
        <div className="content-container grid gap-8 text-center small:grid-cols-3 small:text-left">
          <div>
            <p className="font-display text-2xl text-[#1A1612]">Pay your way</p>
            <p className="mt-2 text-sm text-[#1A1612]/55">
              Paystack, bank transfer, pay on delivery, or WhatsApp checkout.
            </p>
          </div>
          <div>
            <p className="font-display text-2xl text-[#1A1612]">Nigeria only</p>
            <p className="mt-2 text-sm text-[#1A1612]/55">
              Lagos delivery, nationwide express, and free Ogba pickup.
            </p>
          </div>
          <div>
            <p className="font-display text-2xl text-[#1A1612]">Gift ready</p>
            <p className="mt-2 text-sm text-[#1A1612]/55">
              Sets and gift cards for birthdays, thank-yous, and just because.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
