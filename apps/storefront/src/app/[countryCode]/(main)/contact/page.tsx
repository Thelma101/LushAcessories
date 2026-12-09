import { Metadata } from "next"

import {
  BUSINESS_NUMBER,
  INSTAGRAM_URL,
  STORE_ADDRESS,
  WHATSAPP_URL,
} from "@lib/brand-public"
import { INSTAGRAM_HANDLE, STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Contact",
  description: `How to contact ${STORE_NAME}.`,
}

export default function ContactPage() {
  return (
    <PolicyPage title="Contact">
      <p>
        Questions about an order, sizing, delivery across Nigeria, or bulk
        gifting? Reach {STORE_NAME} directly and include your order number if
        applicable.
      </p>
      <div className="mt-4 space-y-2 text-sm">
        <p>
          <strong>WhatsApp:</strong>{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-[#C4A574]"
          >
            +234 813 486 8503
          </a>
        </p>
        <p>
          <strong>Instagram:</strong>{" "}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-[#C4A574]"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </p>
        <p>
          <strong>Store Address:</strong> {STORE_ADDRESS}
        </p>
        <p>
          <strong>Business Registration:</strong> {BUSINESS_NUMBER}
        </p>
      </div>
    </PolicyPage>
  )
}
