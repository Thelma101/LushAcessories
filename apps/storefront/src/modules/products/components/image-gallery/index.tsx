"use client"

import { HttpTypes } from "@medusajs/types"
import Image from "next/image"
import { useState } from "react"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const list = images?.length ? images : []
  const [active, setActive] = useState(0)
  const current = list[active] ?? list[0]

  if (!list.length) {
    return (
      <div className="aspect-[4/5] w-full bg-[#ebe3d6]" aria-hidden />
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ebe3d6]">
        {!!current?.url && (
          <Image
            src={current.url}
            priority
            alt={`Product image ${active + 1}`}
            fill
            quality={90}
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-contain p-4 transition duration-500 small:p-8"
          />
        )}
      </div>

      {list.length > 1 ? (
        <div className="grid grid-cols-4 gap-2 small:grid-cols-5">
          {list.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActive(index)}
              className={`relative aspect-square overflow-hidden bg-[#ebe3d6] transition ${
                index === active
                  ? "ring-1 ring-[#C4A574]"
                  : "opacity-70 hover:opacity-100"
              }`}
              aria-label={`View image ${index + 1}`}
            >
              {!!image.url && (
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              )}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default ImageGallery
