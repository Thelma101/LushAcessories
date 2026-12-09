import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Terms of service",
  description: `Terms that apply to purchases from ${STORE_NAME}.`,
}

export default function TermsPage() {
  return (
    <PolicyPage title="Terms of service">
      <p>
        By placing an order with {STORE_NAME} (BN 3285562), you agree to these
        terms. All prices are listed in Nigerian Naira (NGN). Product
        availability and delivery options are shown on the product pages and at
        checkout, and may change without notice.
      </p>
      <p>
        Orders are confirmed once payment is verified (or upon dispatch for
        eligible Pay on Delivery orders). Returns and exchanges are handled in
        accordance with our return policy.
      </p>
    </PolicyPage>
  )
}
