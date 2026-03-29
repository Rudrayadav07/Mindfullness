import { MessageCircle, Phone } from "lucide-react";

import { clinic } from "@/lib/site-data";

export function FloatingContactBar() {
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 lg:hidden">
      <div className="grid grid-cols-3 overflow-hidden rounded-full border border-white/70 bg-white/92 p-2 shadow-soft backdrop-blur">
        <a
          href={clinic.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-semibold text-ink transition hover:bg-parchment"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
        <a
          href={clinic.whatsappHref}
          className="inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-semibold text-ink transition hover:bg-parchment"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href="#consultation"
          className="inline-flex items-center justify-center rounded-full bg-ink px-3 py-3 text-xs font-semibold text-white"
        >
          Book
        </a>
      </div>
    </div>
  );
}
