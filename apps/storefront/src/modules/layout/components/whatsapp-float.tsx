"use client"

import { WHATSAPP_URL } from "@lib/brand-public"

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-4 z-30 flex items-center gap-2 bg-[#1A1612] px-3.5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[#F7F3EC] shadow-[0_12px_30px_rgba(26,22,18,0.25)] transition hover:bg-[#C4A574] hover:text-[#0F0E0C] small:bottom-6 small:right-6"
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#25D366]" />
      WhatsApp
    </a>
  )
}
