import Link from 'next/link';
import { ArrowUpRight, MessageCircle, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { AGENCY_INFO } from '@/data/mock';

export default function FinalCTA() {
  const whatsappUrl = `https://wa.me/${AGENCY_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Bonjour BAOL UP GRAPHIC, je souhaite planifier un échange stratégique pour mon entreprise.'
  )}`;

  return (
    <section className="bg-[#0a1b24] text-white py-28 lg:py-40 relative overflow-hidden">
      {/* Halo immersif aux couleurs de la marque */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[44rem] bg-[#155678]/25 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-[#07d88d]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 border-b border-white/10 pb-20">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#07d88d] block mb-4">
              Passez à l’étape supérieure
            </span>
            <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black font-sans tracking-tighter uppercase leading-[0.9] mb-6 text-white">
              PRÊT À MARQUER <br />
              <span className="text-[#07d88d]">VOTRE MARCHÉ ?</span>
            </h2>
            <p className="text-xl sm:text-2xl text-[#9bb5c2] font-normal leading-relaxed max-w-xl">
              Confiez votre image à des experts qui mesurent leur succès au vôtre. Bâtissons ensemble une marque influente, admirée et rentable.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#07d88d] hover:bg-[#05be7b] text-[#0a1b24] text-sm uppercase tracking-wider font-black px-9 py-5 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <span>Démarrer un projet</span>
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm uppercase tracking-wider font-bold px-8 py-5 rounded-full transition-all duration-300 backdrop-blur-md"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366] fill-current" />
              <span>WhatsApp Direct Studio</span>
            </a>
          </div>
        </div>

        {/* Garanties et réassurance marketing */}
        <div className="pt-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-[#9bb5c2] text-xs uppercase tracking-widest font-semibold">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-white">
              <Clock className="w-4 h-4 text-[#07d88d]" />
              <span>Proposition détaillée sous 24h ouvrées</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck className="w-4 h-4 text-[#07d88d]" />
              <span>Accompagnement & Suivi Personnalisé</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-[#07d88d] font-bold">
            <span>Discutons de votre vision</span>
            <ArrowRight className="w-4 h-4 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
