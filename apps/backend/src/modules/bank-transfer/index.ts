import { ModuleProvider, Modules } from "@medusajs/framework/utils"
import { BankTransferPaymentService } from "../lush-payments/service-base"

export default ModuleProvider(Modules.PAYMENT, {
  services: [BankTransferPaymentService],
})
