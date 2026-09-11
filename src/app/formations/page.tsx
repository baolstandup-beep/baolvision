import { FORMATION_GRAPHIA } from '@/data/mock';
import Link from 'next/link';
import { GraduationCap, CheckCircle, Calendar, MapPin, Award, ArrowUpRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Formations & Bootcamps — GRAPHIA 2026 | BAOL UP GRAPHIC',
  description: 'Formations professionnelles en infographie, direction artistique et Intelligence Artificielle générative au Sénégal.',
};

export default function FormationsPage() {
  return (
    <main className="pt-32 pb-24 bg-[#f8fafb]">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#155678]/10 border border-[#155678]/20 mb-4 backdrop-blur-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#07d88d]" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#155678]">
            Académie Créative
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#0e2b3b] font-sans tracking-tight leading-[0.95] mb-8">
          FORMER L’ÉLITE <br />
          <span className="text-[#07d88d]">CRÉATIVE DU</span> <br />
          <span className="text-[#155678]">SÉNÉGAL.</span>
        </h1>
        <p className="text-xl sm:text-2xl text-[#537180] max-w-3xl font-normal leading-relaxed">
          Le design et l’IA générative sont les leviers majeurs de l’économie de demain. Découvrez nos
          programmes immersifs pour maîtriser les outils et propulser votre carrière.
        </p>
      </section>

      {/* Carte du Bootcamp Phare GRAPHIA 2026 */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="bg-[#0a1b24] text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-[#155678]/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#07d88d]/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="max-w-3xl mb-12 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#07d88d]/15 border border-[#07d88d]/30 text-[#07d88d] text-xs font-extrabold uppercase tracking-wider mb-6">
              <GraduationCap className="w-4 h-4" />
              <span>Session Officielle 2026</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black font-sans tracking-tight mb-4 text-white">
              {FORMATION_GRAPHIA.title}
            </h2>
            <p className="text-xl text-[#07d88d] font-bold mb-4">
              {FORMATION_GRAPHIA.edition}
            </p>
            <p className="text-[#9bb5c2] text-base sm:text-lg leading-relaxed">
              {FORMATION_GRAPHIA.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-white/10 mb-12 text-sm relative z-10">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-[#07d88d]" />
              <div>
                <span className="text-xs uppercase text-[#9bb5c2] block font-semibold">Durée</span>
                <span className="font-bold text-white">{FORMATION_GRAPHIA.duration}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#07d88d]" />
              <div>
                <span className="text-xs uppercase text-[#9bb5c2] block font-semibold">Lieu</span>
                <span className="font-bold text-white">Touba & Accès Web Direct</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-[#07d88d]" />
              <div>
                <span className="text-xs uppercase text-[#9bb5c2] block font-semibold">Certification</span>
                <span className="font-bold text-white">Certificat d’Aptitude Validé</span>
              </div>
            </div>
          </div>

          {/* Modules */}
          <div className="mb-12 relative z-10">
            <h3 className="text-xl font-bold font-sans text-white mb-6">
              Curriculum & Modules d’Enseignement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FORMATION_GRAPHIA.modules.map((mod, idx) => (
                <div key={idx} className="bg-[#112c3b]/80 border border-[#155678]/40 p-5 rounded-2xl flex items-start gap-4">
                  <span className="text-[#07d88d] font-mono font-bold text-base">0{idx + 1}</span>
                  <span className="text-neutral-200 text-sm font-medium">{mod}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#07d88d] hover:bg-[#05be7b] text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl"
            >
              <span>{FORMATION_GRAPHIA.ctaText}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/221770000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white hover:bg-white/20 border border-white/20 text-xs uppercase tracking-wider font-bold px-7 py-4 rounded-full transition-all"
            >
              <span>Poser une question sur WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
