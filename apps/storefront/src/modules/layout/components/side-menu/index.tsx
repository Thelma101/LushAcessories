"use client"

import { Popover, PopoverPanel, Portal, Transition } from "@headlessui/react"
import { STORE_ADDRESS } from "@lib/brand-public"
import useToggleState from "@lib/hooks/use-toggle-state"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import StoreLogo from "@modules/common/components/store-logo"
import { Text, clx } from "@modules/common/components/ui"
import { Fragment } from "react"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { Locale } from "@lib/data/locales"


const SideMenuItems = {
  Home: "/",
  Shop: "/store",
  Wishlist: "/wishlist",
  "Size Guide": "/size-guide",
  Contact: "/contact",
  Account: "/account",
  Cart: "/cart",
}

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center transition-all ease-out duration-200 focus:outline-none hover:text-ui-fg-base"
                >
                  Menu
                </Popover.Button>
              </div>

              <Portal>
                {open && (
                  <div
                    className="fixed inset-0 z-[90] bg-[#1A1612]/40 backdrop-blur-[2px] pointer-events-auto"
                    onClick={close}
                    data-testid="side-menu-backdrop"
                  />
                )}

                <Transition
                  show={open}
                  as={Fragment}
                  enter="transition ease-out duration-200"
                  enterFrom="-translate-x-full opacity-0"
                  enterTo="translate-x-0 opacity-100"
                  leave="transition ease-in duration-150"
                  leaveFrom="translate-x-0 opacity-100"
                  leaveTo="-translate-x-full opacity-0"
                >
                  <PopoverPanel
                    static
                    className="fixed inset-y-0 left-0 z-[100] flex h-[100dvh] w-[82vw] max-w-[320px] flex-col bg-[#FAF6F0] text-[#1A1612] shadow-2xl border-r border-[#E8DFD3]"
                  >
                    <div
                      data-testid="nav-menu-popup"
                      className="flex h-full flex-col justify-between px-6 py-5"
                    >
                      <div className="flex items-center justify-between border-b border-[#E8DFD3] pb-4" id="xmark">
                        <LocalizedClientLink
                          href="/"
                          onClick={close}
                          className="inline-flex items-center"
                          aria-label="Lush Accessories home"
                        >
                          <StoreLogo size={40} />
                        </LocalizedClientLink>
                        <button
                          data-testid="close-menu-button"
                          onClick={close}
                          aria-label="Close menu"
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#1A1612]/70 transition hover:bg-[#1A1612]/5 hover:text-[#1A1612]"
                        >
                          <XMark />
                        </button>
                      </div>
                      <ul className="my-6 flex flex-1 flex-col divide-y divide-[#E8DFD3]/60 overflow-y-auto">
                        {Object.entries(SideMenuItems).map(([name, href]) => {
                          return (
                            <li key={name}>
                              <LocalizedClientLink
                                href={href}
                                className="flex items-center justify-between py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#1A1612] transition hover:text-[#C4A574]"
                                onClick={close}
                                data-testid={`${name.toLowerCase()}-link`}
                              >
                                <span>{name}</span>
                                <ArrowRightMini className="h-3.5 w-3.5 text-[#1A1612]/35" />
                              </LocalizedClientLink>
                            </li>
                          )
                        })}
                      </ul>
                      <div className="flex flex-col gap-y-3 border-t border-[#E8DFD3] pt-4 text-xs text-[#6B5E52]">
                        {!!locales?.length && (
                          <div
                            className="flex items-center justify-between"
                            onMouseEnter={languageToggleState.open}
                            onMouseLeave={languageToggleState.close}
                          >
                            <LanguageSelect
                              toggleState={languageToggleState}
                              locales={locales}
                              currentLocale={currentLocale}
                            />
                            <ArrowRightMini
                              className={clx(
                                "transition-transform duration-150",
                                languageToggleState.state ? "-rotate-90" : ""
                              )}
                            />
                          </div>
                        )}
                        <div
                          className="flex items-center justify-between"
                          onMouseEnter={countryToggleState.open}
                          onMouseLeave={countryToggleState.close}
                        >
                          {regions && (
                            <CountrySelect
                              toggleState={countryToggleState}
                              regions={regions}
                            />
                          )}
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150",
                              countryToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                        <p className="text-[11px] leading-relaxed text-[#6B5E52]">
                          {STORE_ADDRESS}
                        </p>
                        <Text className="text-[11px] tracking-wide text-[#8C7B6B]">
                          © {new Date().getFullYear()} Lush Accessories. All
                          rights reserved.
                        </Text>
                      </div>
                    </div>
                  </PopoverPanel>
                </Transition>
              </Portal>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
