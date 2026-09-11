import Link from 'next/link';
import { FORMATION_GRAPHIA } from '@/data/mock';
import { ArrowUpRight, GraduationCap, CheckCircle } from 'lucide-react';

export default function FormationSection() {
  return (
    <section className="py-24 lg:py-36 bg-[#f8fafb] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-gradient-to-br from-[#0a1b24] via-[#112c3b] to-[#0a1b24] text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-[#155678]/40 shadow-2xl relative overflow-hidden">
          {/* Halos d'ambiance */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#07d88d]/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#155678]/25 rounded-full blur-[140px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#07d88d]/15 border border-[#07d88d]/30 text-[#07d88d] text-xs font-extrabold uppercase tracking-wider mb-6">
                <GraduationCap className="w-4 h-4" />
                <span>Académie Créative BAOL UP</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans tracking-tight mb-4 text-white">
                Former la prochaine génération de créatifs.
              </h2>

              <p className="text-xl font-bold text-[#07d88d] mb-4">
                {FORMATION_GRAPHIA.title} — {FORMATION_GRAPHIA.edition}
              </p>

              <p className="text-[#9bb5c2] text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
                {FORMATION_GRAPHIA.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {FORMATION_GRAPHIA.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-neutral-200">
                    <CheckCircle className="w-4 h-4 text-[#07d88d] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/formations"
                className="inline-flex items-center gap-3 bg-[#07d88d] hover:bg-[#05be7b] text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Découvrir nos formations</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-5 bg-[#0a1b24]/80 border border-[#155678]/40 rounded-2xl p-6 sm:p-8 backdrop-blur-md">
              <span className="text-xs uppercase tracking-widest text-[#07d88d] block mb-4 font-bold">
                Programme Sommaire
              </span>
              <ul className="space-y-3 text-xs sm:text-sm text-neutral-200">
                {FORMATION_GRAPHIA.modules.map((m, idx) => (
                  <li key={idx} className="flex items-start gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                    <span className="text-[#07d88d] font-mono font-bold">0{idx + 1}</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
