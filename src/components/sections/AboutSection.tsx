import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, TrendingUp, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-24 lg:py-36 bg-[#f8fafb] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#155678]/10 text-[#155678] text-[11px] font-extrabold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#07d88d]" />
              <span>Positionnement Stratégique</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e2b3b] font-sans tracking-tight leading-tight">
              L’alliance de la rigueur stratégique et de la haute créativité.
            </h2>
            <div className="w-16 h-1 bg-[#07d88d] rounded-full mt-6 mb-8" />

            <div className="relative rounded-3xl overflow-hidden border border-[#155678]/15 shadow-xl aspect-4/3 hidden lg:block bg-[#155678]">
              <Image
                src="/logo-baolup.png"
                alt="Logo et Studio BAOL UP GRAPHIC"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#0a1b24]/30" />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-6 text-[#537180] text-lg sm:text-xl leading-relaxed">
              <p className="font-semibold text-[#0e2b3b]">
                À l'ère de l'infobésité et de la concurrence mondialisée, une marque ne peut plus se contenter d'un simple logo décoratif : elle doit imposer sa différence dès les 3 premières secondes.
              </p>
              <p className="text-[#537180] text-base leading-relaxed">
                <strong className="text-[#155678]">BAOL UP GRAPHIC</strong> est une agence créative globale qui conjugue la force du storytelling de marque, la précision du design graphique et la puissance des technologies digitales. Nous accompagnons les décideurs, entrepreneurs et institutions pour transformer leur image en un levier d’acquisition, de fidélisation et de rentabilité pérenne.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#155678]/15">
              <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-[#155678]/10 shadow-2xs">
                <ShieldCheck className="w-5 h-5 text-[#07d88d] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-[#0e2b3b] text-sm">Autorité de Marque</h4>
                  <p className="text-xs text-[#537180]">Installation d'une posture premium face à vos concurrents directs.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-[#155678]/10 shadow-2xs">
                <TrendingUp className="w-5 h-5 text-[#07d88d] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-[#0e2b3b] text-sm">Conversion Maximale</h4>
                  <p className="text-xs text-[#537180]">Supports digitaux et prints calibrés pour générer des leads qualifiés.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-[#155678]/10 shadow-2xs">
                <Zap className="w-5 h-5 text-[#07d88d] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-[#0e2b3b] text-sm">Maîtrise Print & Industrielle</h4>
                  <p className="text-xs text-[#537180]">Zéro compromis sur la colorimétrie CMJN et les finitions d'impression.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-[#155678]/10 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#07d88d] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-[#0e2b3b] text-sm">Impact Culturel & Panafricain</h4>
                  <p className="text-xs text-[#537180]">Des codes visuels en résonance profonde avec les marchés ouest-africains.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/a-propos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#155678] hover:bg-[#07d88d] text-white hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <span>Découvrir notre méthodologie</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              
              <span className="text-xs text-[#537180] font-semibold">
                Plus de 100 leaders et marques nous font confiance.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
