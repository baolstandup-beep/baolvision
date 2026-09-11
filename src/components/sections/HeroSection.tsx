'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Sparkles, ShieldCheck, TrendingUp } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden bg-[#f8fafb]">
      {/* Texture de fond subtile */}
      <div className="absolute inset-0 bg-grain opacity-60 pointer-events-none" />

      {/* Halos d'ambiance aux couleurs officielles Baol Up */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#155678]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] bg-[#07d88d]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Badge d'autorité & Positionnement Stratégique */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#155678]/10 border border-[#155678]/20 mb-8 backdrop-blur-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#07d88d] animate-pulse shadow-sm shadow-[#07d88d]" />
          <span className="text-xs font-bold tracking-wider uppercase text-[#155678]">
            Agence Conseil en Stratégie de Marque & Design • Sénégal 🇸🇳
          </span>
          <span className="text-[#155678]/30">|</span>
          <span className="text-xs text-[#537180] font-semibold hidden sm:inline">
            Standard International 2026
          </span>
        </div>

        {/* Titre XXL Asymétrique */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="hero-title-editorial text-[#0e2b3b] font-sans tracking-tight">
              <span>DONNEZ VIE</span> <br />
              <span className="text-[#537180]/60">À VOTRE</span>{' '}
              <span className="text-[#155678]">IMAGE.</span> <br />
              <span className="text-[#07d88d] drop-shadow-xs">ACCÉLÉREZ</span> <br />
              <span className="relative inline-block">
                VOTRE CROISSANCE.
                <span className="absolute -bottom-2 left-0 w-full h-1.5 bg-[#07d88d] rounded-full" />
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between pb-3">
            <p className="text-lg text-[#537180] leading-relaxed font-normal mb-8">
              <strong className="font-bold text-[#155678]">BAOL UP GRAPHIC</strong> conçoit des
              identités de marque mémorables, des plateformes digitales à haute conversion et des
              stratégies visuelles taillées pour conquérir votre marché et installer une autorité durable.
            </p>

            {/* CTAs Orientés Conversion & Action */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 bg-[#155678] text-white hover:bg-[#07d88d] hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>Demander un cadrage stratégique</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="#realisations"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#155678] hover:bg-[#f0f4f7] border border-[#155678]/25 text-xs uppercase tracking-wider font-extrabold px-7 py-4 rounded-full transition-all duration-300 shadow-xs"
              >
                <span>Études de cas & Résultats</span>
              </Link>
            </div>

            {/* Micro Réassurance Marketing */}
            <div className="flex items-center gap-4 text-xs text-[#537180] font-medium pt-2 border-t border-[#155678]/10">
              <span className="flex items-center gap-1.5 text-[#155678] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#07d88d]" />
                Audit & Devis sous 24h
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#07d88d]" />
                ROI & Impact Mesurable
              </span>
            </div>
          </div>
        </div>

        {/* Composition Asymétrique de Mockups & Logo officiel */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Bloc 1 : Grand visuel principal */}
          <div className="md:col-span-7 relative group overflow-hidden rounded-3xl border border-[#155678]/15 shadow-2xl bg-[#155678] h-[380px] sm:h-[480px]">
            <Image
              src="/logo-baolup.png"
              alt="BAOL UP GRAPHIC Logo & Direction Artistique Officielle"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1b24]/90 via-[#0a1b24]/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#07d88d] block mb-1">
                  Branding & Direction Artistique
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-sans">
                  Identités Mémorables pour Leaders et Marques Visionnaires
                </h3>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/90 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                <Sparkles className="w-3.5 h-3.5 text-[#07d88d]" />
                <span>Excellence Panafricaine</span>
              </div>
            </div>
          </div>

          {/* Bloc 2 & 3 : Visuels superposés asymétriques */}
          <div className="md:col-span-5 grid grid-cols-1 gap-6">
            <div className="relative group overflow-hidden rounded-3xl border border-[#155678]/15 shadow-xl bg-neutral-900 h-[230px]">
              <Image
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop"
                alt="Salixate Café Touba Packaging"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1b24]/90 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#07d88d] block mb-1">
                  Packaging & Valorisation Produit
                </span>
                <h4 className="text-lg font-bold">Salixate Café Touba — Déploiement Export</h4>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-3xl border border-[#155678]/15 shadow-xl bg-neutral-900 h-[230px]">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"
                alt="GDA Architect Web Experience"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1b24]/90 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#07d88d] block mb-1">
                  Plateforme Digitale & UI/UX
                </span>
                <h4 className="text-lg font-bold">GDA Architect — Expérience Interactive</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
