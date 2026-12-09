import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { IG_PRODUCT_SHOTS } from "@lib/ig-assets"

const CATEGORIES = [
  {
    title: "Earrings",
    href: "/categories/earrings",
    image: IG_PRODUCT_SHOTS[0].src,
  },
  {
    title: "Necklaces",
    href: "/categories/necklaces",
    image: IG_PRODUCT_SHOTS[4].src,
  },
  {
    title: "Sets",
    href: "/categories/gift-sets",
    image: IG_PRODUCT_SHOTS[2].src,
  },
  {
    title: "Bracelets",
    href: "/categories/bracelets",
    image: IG_PRODUCT_SHOTS[3].src,
  },
]

export default function CategoryEdit() {
  return (
    <section className="border-b border-[#1A1612]/08 py-16 small:py-20">
      <div className="content-container">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A574]">
              Shop by edit
            </p>
            <h2 className="mt-3 font-display text-3xl text-[#1A1612] small:text-4xl">
              Find your finish
            </h2>
          </div>
          <LocalizedClientLink
            href="/store"
            className="hidden text-[11px] uppercase tracking-[0.22em] text-[#1A1612]/55 transition hover:text-[#C4A574] small:inline-flex"
          >
            All pieces →
          </LocalizedClientLink>
        </div>
        <div className="grid grid-cols-2 gap-3 small:grid-cols-4 small:gap-4">
          {CATEGORIES.map((cat) => (
            <LocalizedClientLink
              key={cat.title}
              href={cat.href}
              className="group relative aspect-[3/4] overflow-hidden bg-[#e8dfd0]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.title}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
              <span className="absolute bottom-4 left-4 font-display text-xl tracking-wide text-[#F7F3EC] small:text-2xl">
                {cat.title}
              </span>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </section>
  )
}
