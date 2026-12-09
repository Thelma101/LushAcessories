import { Metadata } from "next"
import WishlistClient from "@modules/wishlist/components/wishlist-client"

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Saved pieces from Lush Accessories.",
}

export default function WishlistPage() {
  return (
    <div className="content-container py-16">
      <p className="text-xs tracking-[0.25em] uppercase text-[#C4A574]">Saved</p>
      <h1 className="mt-2 font-display text-4xl text-[#1A1612]">Wishlist</h1>
      <p className="mt-3 max-w-lg text-[#1A1612]/65">
        Pieces you love, kept for later. Saved on this device until you check
        out.
      </p>
      <div className="mt-10">
        <WishlistClient />
      </div>
    </div>
  )
}
