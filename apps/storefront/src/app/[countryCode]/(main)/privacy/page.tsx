import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${STORE_NAME} collects and uses personal data.`,
}

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy policy">
      <p>
        {STORE_NAME} collects the information you provide at checkout, such as
        your name, phone number, email address, and delivery address, to process
        and deliver your order across Nigeria.
      </p>
      <p>
        Online card and bank payments are processed securely by Paystack and are
        never stored by {STORE_NAME}. Cookies are used solely to keep your
        shopping bag and account session active.
      </p>
    </PolicyPage>
  )
}
