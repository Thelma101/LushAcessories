import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import { Cormorant_Garamond, Figtree } from "next/font/google"
import "styles/globals.css"
import { WishlistProvider } from "@modules/wishlist/context"

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-lush-display",
  display: "swap",
})

const body = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-lush-body",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: {
    default: "Lush Accessories",
    template: "%s | Lush Accessories",
  },
  description:
    "Unisex fashion accessories and gift shop in Nigeria. Shop online with nationwide delivery.",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/brand/logo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/brand/apple-touch-icon.png" }],
  },
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-mode="light"
      className={`${display.variable} ${body.variable}`}
    >
      <head>
        <link rel="ucp" href="/.well-known/ucp" />
      </head>
      <body className="font-body bg-[#F7F3EC] text-[#1A1612] antialiased">
        <WishlistProvider>
          <main className="relative">{props.children}</main>
        </WishlistProvider>
      </body>
    </html>
  )
}
