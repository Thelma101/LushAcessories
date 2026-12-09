"use client"

import { useWishlist } from "../context"

type Props = {
  id: string
  handle: string
  title: string
  thumbnail?: string | null
  className?: string
}

export default function WishlistButton({
  id,
  handle,
  title,
  thumbnail,
  className = "",
}: Props) {
  const { isWishlisted, toggle } = useWishlist()
  const active = isWishlisted(id)

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      className={`lush-wish-btn inline-flex h-10 w-10 items-center justify-center transition ${className}`}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle({ id, handle, title, thumbnail })
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill={active ? "#C4A574" : "none"}
        stroke={active ? "#C4A574" : "currentColor"}
        strokeWidth="1.6"
        className={active ? "lush-wish-pop" : undefined}
      >
        <path d="M12 21s-7.2-4.35-9.6-8.4C.7 9.3 2.1 6 5.4 6c1.8 0 3.1 1 3.9 2.1C10.1 7 11.4 6 13.2 6c3.3 0 4.7 3.3 3 6.6C19.2 16.65 12 21 12 21z" />
      </svg>
    </button>
  )
}
