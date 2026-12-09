import {
  AbstractPaymentProvider,
  MedusaError,
} from "@medusajs/framework/utils"
import type {
  AuthorizePaymentInput,
  AuthorizePaymentOutput,
  CancelPaymentInput,
  CancelPaymentOutput,
  CapturePaymentInput,
  CapturePaymentOutput,
  DeletePaymentInput,
  DeletePaymentOutput,
  GetPaymentStatusInput,
  GetPaymentStatusOutput,
  InitiatePaymentInput,
  InitiatePaymentOutput,
  RefundPaymentInput,
  RefundPaymentOutput,
  RetrievePaymentInput,
  RetrievePaymentOutput,
  UpdatePaymentInput,
  UpdatePaymentOutput,
} from "@medusajs/framework/types"

type Options = Record<string, unknown>

/**
 * Shared helpers for offline / redirect-style Nigeria payment methods.
 */
export abstract class LushManualPaymentService extends AbstractPaymentProvider<Options> {
  protected methodLabel = "Payment"
  protected options: Options

  constructor(container: Record<string, unknown>, options: Options) {
    super(container, options)
    this.options = options || {}
  }

  async getPaymentStatus(
    input: GetPaymentStatusInput
  ): Promise<GetPaymentStatusOutput> {
    const status = (input.data?.status as string) || "pending"
    return { status: status as GetPaymentStatusOutput["status"] }
  }

  async initiatePayment(
    input: InitiatePaymentInput
  ): Promise<InitiatePaymentOutput> {
    const id = `lush_${this.getIdentifier()}_${Date.now()}`
    return {
      id,
      data: {
        id,
        method: this.getIdentifier(),
        label: this.methodLabel,
        amount: input.amount,
        currency_code: input.currency_code,
        status: "pending",
      },
    }
  }

  async authorizePayment(
    input: AuthorizePaymentInput
  ): Promise<AuthorizePaymentOutput> {
    return {
      status: "authorized",
      data: {
        ...input.data,
        status: "authorized",
        authorized_at: new Date().toISOString(),
      },
    }
  }

  async capturePayment(
    input: CapturePaymentInput
  ): Promise<CapturePaymentOutput> {
    return {
      data: {
        ...input.data,
        status: "captured",
        captured_at: new Date().toISOString(),
      },
    }
  }

  async cancelPayment(input: CancelPaymentInput): Promise<CancelPaymentOutput> {
    return {
      data: {
        ...input.data,
        status: "canceled",
      },
    }
  }

  async deletePayment(input: DeletePaymentInput): Promise<DeletePaymentOutput> {
    return { data: input.data ?? {} }
  }

  async refundPayment(input: RefundPaymentInput): Promise<RefundPaymentOutput> {
    return {
      data: {
        ...input.data,
        status: "refunded",
        refund_amount: input.amount,
      },
    }
  }

  async retrievePayment(
    input: RetrievePaymentInput
  ): Promise<RetrievePaymentOutput> {
    return { data: input.data ?? {} }
  }

  async updatePayment(input: UpdatePaymentInput): Promise<UpdatePaymentOutput> {
    return {
      data: {
        ...input.data,
        amount: input.amount,
        currency_code: input.currency_code,
      },
    }
  }

  async getWebhookActionAndData() {
    return {
      action: "not_supported" as const,
      data: { session_id: "", amount: 0 },
    }
  }

  getIdentifier(): string {
    return (this.constructor as typeof LushManualPaymentService & {
      identifier: string
    }).identifier
  }
}

export class PaystackPaymentService extends LushManualPaymentService {
  static identifier = "paystack"
  protected methodLabel = "Paystack (Card / Transfer / USSD)"

  static validateOptions(options: Record<string, unknown>): void | never {
    // Allow boot without keys; live charges require secret key.
    if (options.require_key && !options.secret_key) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Paystack secret_key is required"
      )
    }
  }

  async initiatePayment(
    input: InitiatePaymentInput
  ): Promise<InitiatePaymentOutput> {
    const base = await super.initiatePayment(input)
    const secret = this.options?.secret_key as string | undefined
    const publicKey = this.options?.public_key as string | undefined

    if (!secret) {
      return {
        ...base,
        data: {
          ...base.data,
          paystack_mode: "manual_fallback",
          message:
            "Paystack keys not configured. Order will be marked for payment follow-up.",
          public_key: publicKey || null,
        },
      }
    }

    // Amount for Paystack is in kobo (NGN * 100)
    const amountMajor = Number(input.amount)
    const amountKobo = Math.round(amountMajor * 100)
    const email =
      (input.data?.email as string) ||
      ((input.context as { customer?: { email?: string } })?.customer?.email) ||
      "customer@lushaccessories.ng"
    const reference = String(base.id)

    const response = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secret}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          amount: amountKobo,
          currency: (input.currency_code || "NGN").toUpperCase(),
          reference,
          callback_url: this.options?.callback_url as string | undefined,
          metadata: {
            medusa_session: input.data?.session_id,
          },
        }),
      }
    )

    const payload = (await response.json()) as {
      status: boolean
      message?: string
      data?: { authorization_url?: string; access_code?: string; reference?: string }
    }

    if (!response.ok || !payload.status) {
      throw new MedusaError(
        MedusaError.Types.UNEXPECTED_STATE,
        `Paystack init failed: ${payload.message || response.statusText}`
      )
    }

    return {
      id: reference,
      data: {
        ...base.data,
        paystack_mode: "live",
        authorization_url: payload.data?.authorization_url,
        access_code: payload.data?.access_code,
        reference: payload.data?.reference || reference,
        public_key: publicKey || null,
      },
    }
  }

  async authorizePayment(
    input: AuthorizePaymentInput
  ): Promise<AuthorizePaymentOutput> {
    const secret = this.options?.secret_key as string | undefined
    const reference = (input.data?.reference || input.data?.id) as string

    if (!secret || input.data?.paystack_mode === "manual_fallback") {
      return super.authorizePayment(input)
    }

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: { Authorization: `Bearer ${secret}` },
      }
    )
    const payload = (await response.json()) as {
      status: boolean
      data?: { status?: string }
      message?: string
    }

    if (payload.status && payload.data?.status === "success") {
      return {
        status: "captured",
        data: {
          ...input.data,
          status: "captured",
          paystack_status: payload.data.status,
        },
      }
    }

    // Keep order flow unblocked in test; mark authorized for manual review
    return {
      status: "authorized",
      data: {
        ...input.data,
        status: "authorized",
        paystack_status: payload.data?.status || "pending",
        message: payload.message,
      },
    }
  }
}

export class CodPaymentService extends LushManualPaymentService {
  static identifier = "cod"
  protected methodLabel = "Pay on Delivery"
}

export class BankTransferPaymentService extends LushManualPaymentService {
  static identifier = "bank-transfer"
  protected methodLabel = "Bank Transfer"
}

export class WhatsappPaymentService extends LushManualPaymentService {
  static identifier = "whatsapp"
  protected methodLabel = "Complete via WhatsApp"

  async initiatePayment(
    input: InitiatePaymentInput
  ): Promise<InitiatePaymentOutput> {
    const base = await super.initiatePayment(input)
    return {
      ...base,
      data: {
        ...base.data,
        whatsapp_url:
          (this.options?.whatsapp_url as string) ||
          "https://wa.me/message/65E6TRAWCOOKC1",
        message:
          "After placing your order, chat us on WhatsApp to confirm payment and delivery.",
      },
    }
  }
}
