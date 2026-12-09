"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { IG_HERO } from "@lib/ig-assets"

const Hero = () => {
  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#0F0E0C]">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center transition-transform duration-[8s] ease-out will-change-transform"
        style={{
          backgroundImage: `url('${IG_HERO}')`,
          animation: "lush-kenburns 18s ease-out forwards",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,9,8,0.35) 0%, rgba(10,9,8,0.15) 35%, rgba(10,9,8,0.72) 68%, rgba(10,9,8,0.92) 100%), linear-gradient(105deg, rgba(10,9,8,0.78) 0%, rgba(10,9,8,0.2) 48%, rgba(10,9,8,0.45) 100%)",
        }}
        aria-hidden
      />
      <div className="lush-hero-grain absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-end px-6 pb-16 pt-28 small:px-12 small:pb-28">
        <div className="lush-fade-up max-w-3xl">
          <p className="font-display text-[clamp(3.5rem,12vw,8.5rem)] leading-[0.88] tracking-[0.04em] text-[#F7F3EC] drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
            LUSH
          </p>
          <p className="mt-1 font-display text-[clamp(1rem,2.4vw,1.75rem)] tracking-[0.42em] text-[#C4A574]">
            ACCESSORIES
          </p>
          <h1 className="sr-only">Lush Accessories</h1>
          <p className="mt-8 max-w-md font-display text-[clamp(1.35rem,2.5vw,2rem)] leading-snug text-[#F7F3EC]">
            Jewelry that finishes the look.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed tracking-wide text-[#E8E0D4]/80">
            Unisex fashion accessories and gifts, crafted for presence —
            online across Nigeria, or in-store in Ogba.
          </p>
          <div className="mt-10">
            <LocalizedClientLink
              href="/store"
              className="inline-flex min-w-[10.5rem] items-center justify-center bg-[#C4A574] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0F0E0C] transition duration-300 hover:bg-[#d8c09a]"
            >
              Shop now
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
