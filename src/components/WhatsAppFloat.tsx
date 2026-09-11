import { MessageCircle } from 'lucide-react';
import { AGENCY_INFO } from '@/data/mock';

export default function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${AGENCY_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Bonjour BAOL UP GRAPHIC, je souhaite discuter d’un projet pour mon entreprise.'
  )}`;

  return (
    <aside aria-label="Support WhatsApp" className="fixed bottom-6 right-6 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 bg-[#07d88d] text-[#0a1b24] px-4 py-3 rounded-full shadow-lg shadow-[#07d88d]/30 hover:shadow-xl hover:shadow-[#07d88d]/50 hover:scale-105 active:scale-95 transition-all duration-300 border border-white/30"
        aria-label="Contacter BAOL UP GRAPHIC sur WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline text-xs font-black uppercase tracking-wider">
          WhatsApp Direct
        </span>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full flex items-center justify-center">
          <span className="w-2 h-2 bg-[#155678] rounded-full animate-ping" />
        </span>
      </a>
    </aside>
  );
}
