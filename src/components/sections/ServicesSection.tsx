'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES_DATA } from '@/data/mock';
import { ArrowUpRight, Check, Sparkles, Target } from 'lucide-react';

export default function ServicesSection() {
  const [activeImage, setActiveImage] = useState<string>(SERVICES_DATA[0].previewImage);

  return (
    <section id="services" className="py-24 lg:py-36 bg-[#0a1b24] text-white relative overflow-hidden">
      {/* Halos lumineux */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-[#155678]/30 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#07d88d]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#07d88d]/15 text-[#07d88d] text-[11px] font-extrabold uppercase tracking-widest mb-3">
              <Sparkles className="w-3 h-3" />
              <span>Pôles d'Expertise 360°</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans tracking-tight text-white">
              Des Solutions Conçues pour le Leadership.
            </h2>
          </div>
          <p className="text-[#9bb5c2] text-base max-w-md">
            Nous combinons stratégie de marque, design de précision et technologies web pour transformer votre proposition de valeur en résultats tangibles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Lignes de services */}
          <div className="lg:col-span-8 divide-y divide-white/10">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                onMouseEnter={() => setActiveImage(service.previewImage)}
                className="group py-8 first:pt-0 transition-colors duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-baseline gap-6">
                    <span className="text-xs font-mono text-[#07d88d] tracking-widest font-bold">
                      {service.number}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#07d88d] transition-colors duration-200">
                      {service.title}
                    </h3>
                  </div>
                  <Link
                    href={`/services#${service.id}`}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#07d88d] group-hover:text-[#0a1b24] group-hover:border-[#07d88d] transition-all duration-200 shrink-0"
                    aria-label={`En savoir plus sur ${service.title}`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <p className="text-[#9bb5c2] text-sm sm:text-base leading-relaxed pl-10 max-w-2xl mb-4">
                  {service.description}
                </p>

                {/* Prestations */}
                <div className="pl-10 flex flex-wrap gap-2 pt-2">
                  {service.deliverables.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs text-neutral-200 bg-white/5 border border-white/10 px-3 py-1 rounded-full"
                    >
                      <Check className="w-3 h-3 text-[#07d88d]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Preview Image Sticky */}
          <div className="lg:col-span-4 hidden lg:block sticky top-32">
            <div className="relative rounded-3xl overflow-hidden border border-[#155678]/40 shadow-2xl h-[480px] bg-[#112c3b]">
              <Image
                src={activeImage}
                alt="Service Preview BAOL UP GRAPHIC"
                fill
                className="object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1b24]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-[#07d88d] font-bold block mb-1">
                  Excellence Créative Certifiée
                </span>
                <p className="text-sm text-neutral-300 font-medium">
                  Direction artistique et accompagnement calibrés pour générer un retour sur investissement rapide.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-wider font-extrabold text-[#07d88d] hover:text-white transition-colors"
          >
            <span>Consulter le détail complet de nos prestations et livrables</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
