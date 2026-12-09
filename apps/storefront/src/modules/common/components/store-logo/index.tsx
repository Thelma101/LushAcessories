import { STORE_LOGO } from "@lib/ig-assets"
import { clx } from "@modules/common/components/ui"

type StoreLogoProps = {
  className?: string
  /** Pixel height of the mark; width follows the square logo. */
  size?: number
  priority?: boolean
}

export default function StoreLogo({
  className,
  size = 44,
  priority = false,
}: StoreLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={STORE_LOGO}
      alt="Lush Accessories & Gift Shop"
      width={size}
      height={size}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
      className={clx(
        "block shrink-0 rounded-full object-cover shadow-[0_0_0_1px_rgba(196,165,116,0.35)]",
        className
      )}
    />
  )
}
