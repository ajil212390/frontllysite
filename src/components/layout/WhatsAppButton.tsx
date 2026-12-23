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
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#050A18]/95 text-white shadow-[0_14px_30px_rgba(0,40,120,0.35)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#00D4FF]/60 sm:right-5 sm:bottom-5 sm:h-auto sm:w-auto sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-sm sm:font-semibold"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#00D4FF] to-[#0052FF] text-white">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
