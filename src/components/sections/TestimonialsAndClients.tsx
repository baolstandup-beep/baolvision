import Image from 'next/image';
import { TESTIMONIALS_DATA, CLIENTS_DATA } from '@/data/mock';
import { Star } from 'lucide-react';

export default function TestimonialsAndClients() {
  return (
    <section className="py-24 lg:py-36 bg-[#f8fafb] relative border-t border-[#155678]/15">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Témoignages */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#155678] block mb-3">
              Témoignages
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e2b3b] font-sans tracking-tight">
              Ce que disent nos clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((t) => (
              <div
                key={t.id}
                className="bg-white p-8 rounded-3xl border border-[#155678]/15 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-6 text-[#07d88d]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-[#537180] text-sm sm:text-base leading-relaxed italic mb-8">
                    « {t.quote} »
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden bg-neutral-200 shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0e2b3b]">{t.name}</h4>
                    <p className="text-xs text-[#537180]">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clients & Partenaires avec grille monochrome réactive */}
        <div className="pt-16 border-t border-[#155678]/15">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#537180]/70">
              Ils nous font confiance
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 items-center">
            {CLIENTS_DATA.map((client) => (
              <div
                key={client.id}
                className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-white border border-[#155678]/15 hover:border-[#07d88d] hover:shadow-md transition-all duration-300"
              >
                <span className="font-extrabold text-base sm:text-lg font-sans tracking-tight text-[#537180] group-hover:text-[#155678] transition-colors">
                  {client.logoText}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#537180]/60 group-hover:text-[#07d88d] transition-colors mt-1 font-bold">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
