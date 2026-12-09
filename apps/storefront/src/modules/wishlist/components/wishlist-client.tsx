"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useWishlist } from "../context"

export default function WishlistClient() {
  const { items, remove, clear } = useWishlist()

  if (!items.length) {
    return (
      <div className="border border-[#1A1612]/10 bg-white/40 px-6 py-14 text-center">
        <p className="font-display text-2xl text-[#1A1612]">Nothing saved yet</p>
        <p className="mt-2 text-sm text-[#1A1612]/60">
          Tap the heart on any product to build your list.
        </p>
        <LocalizedClientLink
          href="/store"
          className="mt-6 inline-flex bg-[#1A1612] px-6 py-3 text-sm text-[#F7F3EC]"
        >
          Browse the shop
        </LocalizedClientLink>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <button
          type="button"
          onClick={clear}
          className="text-sm text-[#1A1612]/55 underline-offset-2 hover:underline"
        >
          Clear all
        </button>
      </div>
      <ul className="grid grid-cols-1 gap-6 small:grid-cols-2 medium:grid-cols-3">
        {items.map((item) => (
          <li key={item.id} className="group relative">
            <LocalizedClientLink href={`/products/${item.handle}`}>
              <div className="aspect-[4/5] overflow-hidden bg-[#efe8dc]">
                {item.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : null}
              </div>
              <p className="mt-3 text-sm text-[#1A1612]">{item.title}</p>
            </LocalizedClientLink>
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="mt-2 text-xs tracking-wide text-[#1A1612]/50 hover:text-[#C4A574]"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
