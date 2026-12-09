import { ModuleProvider, Modules } from "@medusajs/framework/utils"
import { PaystackPaymentService } from "../lush-payments/service-base"

export default ModuleProvider(Modules.PAYMENT, {
  services: [PaystackPaymentService],
})
