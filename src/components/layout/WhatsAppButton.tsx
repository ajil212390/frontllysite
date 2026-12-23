import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function WhatsAppButton() {
  const href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Frontlly Infotech on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#050A18]/95 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(0,40,120,0.35)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#00D4FF]/60 sm:px-5"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#00D4FF] to-[#0052FF] text-white">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
