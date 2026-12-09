import { ModuleProvider, Modules } from "@medusajs/framework/utils"
import { WhatsappPaymentService } from "../lush-payments/service-base"

export default ModuleProvider(Modules.PAYMENT, {
  services: [WhatsappPaymentService],
})
