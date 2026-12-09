import { ModuleProvider, Modules } from "@medusajs/framework/utils"
import {
  BankTransferPaymentService,
  CodPaymentService,
  PaystackPaymentService,
  WhatsappPaymentService,
} from "./service-base"

export default ModuleProvider(Modules.PAYMENT, {
  services: [
    PaystackPaymentService,
    CodPaymentService,
    BankTransferPaymentService,
    WhatsappPaymentService,
  ],
})
