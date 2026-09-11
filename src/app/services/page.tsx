import Image from 'next/image';
import Link from 'next/link';
import { SERVICES_DATA } from '@/data/mock';
import { ArrowUpRight, CheckCircle, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Nos Services — BAOL UP GRAPHIC | Agence Créative',
  description: 'Découvrez nos expertises : Branding, Design Graphique, Packaging, Web & Digital, Social Media et Motion Design.',
};

export default function ServicesPage() {
  return (
    <main className="pt-32 pb-24 bg-[#f8fafb]">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#155678]/10 border border-[#155678]/20 mb-4 backdrop-blur-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#07d88d]" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#155678]">
            Nos Expertises 360°
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#0e2b3b] font-sans tracking-tight leading-[0.95] mb-8">
          DES SERVICES <br />
          <span className="text-[#07d88d]">PENSÉS POUR</span> <br />
          <span className="text-[#155678]">L’EXCELLENCE.</span>
        </h1>
        <p className="text-xl sm:text-2xl text-[#537180] max-w-3xl font-normal leading-relaxed">
          De l’esquisse initiale au déploiement technique multi-supports, nous mettons notre savoir-faire
          créatif au service de votre rentabilité et de votre renommée.
        </p>
      </section>

      {/* Liste détaillée des 6 services */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-24">
        {SERVICES_DATA.map((service, index) => {
          const isEven = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`pt-12 border-t border-[#155678]/15 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                isEven ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <span className="text-sm font-mono font-bold text-[#07d88d] tracking-widest block mb-2">
                  SERVICE {service.number}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0e2b3b] font-sans tracking-tight mb-4">
                  {service.title}
                </h2>
                <p className="text-lg font-semibold text-[#155678] mb-6">
                  {service.subtitle}
                </p>
                <p className="text-[#537180] leading-relaxed text-base mb-8">
                  {service.description}
                </p>

                {/* Prestations */}
                <div className="mb-8">
                  <h4 className="text-xs uppercase tracking-widest text-[#537180] font-extrabold mb-4">
                    Prestations Incluses
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-[#0e2b3b] font-medium">
                        <CheckCircle className="w-4 h-4 text-[#07d88d] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#155678] hover:bg-[#07d88d] text-white hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-7 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <span>Parler de mon projet</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="relative h-[380px] sm:h-[460px] rounded-3xl overflow-hidden border border-[#155678]/20 shadow-xl bg-[#0a1b24]">
                  <Image
                    src={service.previewImage}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1b24]/40 to-transparent" />
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
