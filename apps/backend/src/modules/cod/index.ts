import { ModuleProvider, Modules } from "@medusajs/framework/utils"
import { CodPaymentService } from "../lush-payments/service-base"

export default ModuleProvider(Modules.PAYMENT, {
  services: [CodPaymentService],
})
