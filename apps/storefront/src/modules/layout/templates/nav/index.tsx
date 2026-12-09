import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50">
      <header className="relative h-[4.25rem] border-b border-[#1A1612]/08 bg-[#F7F3EC]/92 backdrop-blur-md">
        <nav className="content-container flex h-full w-full items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#1A1612]/75">
          <div className="flex h-full flex-1 basis-0 items-center gap-6">
            <SideMenu
              regions={regions}
              locales={locales}
              currentLocale={currentLocale}
            />
            <LocalizedClientLink
              href="/store"
              className="hidden transition hover:text-[#C4A574] small:inline-flex"
            >
              Shop
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/gift-cards"
              className="hidden transition hover:text-[#C4A574] small:inline-flex"
            >
              Gifts
            </LocalizedClientLink>
          </div>

          <LocalizedClientLink
            href="/"
            className="font-display text-2xl tracking-[0.28em] text-[#1A1612] transition hover:text-[#C4A574]"
            data-testid="nav-store-link"
          >
            LUSH
          </LocalizedClientLink>

          <div className="flex h-full flex-1 basis-0 items-center justify-end gap-5">
            <Search />
            <LocalizedClientLink
              className="hidden transition hover:text-[#C4A574] small:inline-flex"
              href="/wishlist"
            >
              Wishlist
            </LocalizedClientLink>
            <LocalizedClientLink
              className="hidden transition hover:text-[#C4A574] small:inline-flex"
              href="/account"
              data-testid="nav-account-link"
            >
              Account
            </LocalizedClientLink>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="transition hover:text-[#C4A574]"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Bag (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
