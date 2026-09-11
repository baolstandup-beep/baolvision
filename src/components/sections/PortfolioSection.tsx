'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS_DATA } from '@/data/mock';
import { Project } from '@/types';
import { 
  ArrowUpRight, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  Sparkles, 
  Eye, 
  MessageCircle, 
  CheckCircle2, 
  ExternalLink 
} from 'lucide-react';

const CATEGORIES = [
  'Tous',
  'Branding',
  'Affiches',
  'Réseaux sociaux',
  'Packaging',
  'Identité visuelle',
  'Print',
  'Web Design'
] as const;

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  
  // Custom cursor position state
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringProject, setIsHoveringProject] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter logic
  const filteredProjects = selectedCategory === 'Tous'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => {
        if (selectedCategory === 'Branding') {
          return p.category === 'Branding' || p.tags.includes('Branding');
        }
        if (selectedCategory === 'Identité visuelle') {
          return p.category === 'Identité visuelle' || p.tags.includes('Identité visuelle');
        }
        if (selectedCategory === 'Web Design') {
          return p.category === 'Web Design' || p.tags.includes('Web Design');
        }
        return p.category === selectedCategory;
      });

  // Track mouse movement for luxury custom cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeProject) return;
      if (e.key === 'Escape') {
        setActiveProject(null);
      } else if (e.key === 'ArrowRight') {
        navigateModal(1);
      } else if (e.key === 'ArrowLeft') {
        navigateModal(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, filteredProjects]);

  // Modal navigation next/prev
  const navigateModal = (direction: number) => {
    if (!activeProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === activeProject.id);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + filteredProjects.length) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIndex]);
  };

  const whatsappUrl = `https://wa.me/221770000000?text=${encodeURIComponent(
    'Bonjour BAOL UP GRAPHIC, j’ai découvert votre portfolio et je souhaite collaborer sur un projet haut de gamme.'
  )}`;

  return (
    <section 
      id="realisations" 
      ref={containerRef}
      className="relative bg-[#0A1B24] text-[#F2F2F2] py-28 lg:py-44 overflow-hidden selection:bg-[#07D88D] selection:text-[#0A1B24]"
    >
      {/* Halos lumineux subtils & ambiance studio premium */}
      <div className="absolute top-1/4 -left-48 w-[38rem] h-[38rem] bg-[#155678]/25 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-2/3 -right-48 w-[42rem] h-[42rem] bg-[#07D88D]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#07D88D]/30 to-transparent" />

      {/* =========================================================================
          CUSTOM TRAILING CURSOR (DESKTOP ONLY)
          ========================================================================= */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 transition-opacity duration-300 hidden md:block ${
          isHoveringProject ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
        style={{
          transform: `translate3d(${cursorPos.x - 45}px, ${cursorPos.y - 45}px, 0)`,
          willChange: 'transform'
        }}
      >
        <div className="w-[90px] h-[90px] rounded-full bg-[#07D88D] text-[#0A1B24] flex flex-col items-center justify-center font-sans shadow-2xl shadow-[#07D88D]/40 backdrop-blur-xs transition-transform duration-150">
          <span className="text-[11px] font-black tracking-widest uppercase leading-none">VOIR</span>
          <span className="text-sm font-black leading-none mt-0.5">↗</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* =========================================================================
            HEADER DE SECTION AWWWARDS
            ========================================================================= */}
        <div className="mb-20 lg:mb-28">
          {/* Petit Label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#07D88D] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#07D88D]">
              NOTRE SAVOIR-FAIRE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end justify-between">
            {/* Grand Titre */}
            <div className="lg:col-span-7">
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#F2F2F2] tracking-tight leading-[1.05]">
                Des idées qui deviennent <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F2F2F2] to-[#9BB5C2]">
                  des identités fortes.
                </span>
              </h2>
            </div>

            {/* Texte descriptif & Compteur */}
            <div className="lg:col-span-5 lg:pl-6">
              <p className="text-base sm:text-lg text-[#9BB5C2] font-light leading-relaxed mb-4">
                Découvrez une sélection de projets imaginés et réalisés par Baol Up Graphic pour des marques, entreprises et entrepreneurs.
              </p>
              <div className="flex items-center gap-4 text-xs font-mono text-[#537180] tracking-wider uppercase">
                <span className="text-[#07D88D] font-bold">Sélection 2024 — 2026</span>
                <span>•</span>
                <span>{filteredProjects.length} Projets présentés</span>
              </div>
            </div>
          </div>

          {/* TITRE GRAPHIQUE GÉANT ÉDITORIAL : CONCEPTIONS GRAPHIQUES ↘ */}
          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tighter text-[#155678]/40 hover:text-[#07D88D]/30 transition-colors duration-700 select-none">
              CONCEPTIONS <span className="text-white/90">GRAPHIQUES</span> ↘
            </h1>
            <span className="text-xs font-mono text-[#9BB5C2] uppercase tracking-widest shrink-0">
              Curated Works
            </span>
          </div>
        </div>

        {/* =========================================================================
            FILTRES DE CATÉGORIES
            ========================================================================= */}
        <div className="mb-16 lg:mb-20">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-1 scrollbar-none">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07D88D] ${
                    isActive
                      ? 'bg-[#07D88D] text-[#0A1B24] font-bold shadow-lg shadow-[#07D88D]/25 scale-[1.02]'
                      : 'bg-white/5 text-[#9BB5C2] hover:text-[#F2F2F2] hover:bg-white/10 border border-white/10'
                  }`}
                  aria-pressed={isActive}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            PORTFOLIO : GRILLE HARMONISÉE DE MÊME DIMENSION (3 COLONNES DESKTOP)
            ========================================================================= */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
                  key={project.id}
                  className="col-span-1 group cursor-pointer"
                  onMouseEnter={() => setIsHoveringProject(true)}
                  onMouseLeave={() => setIsHoveringProject(false)}
                  onClick={() => setActiveProject(project)}
                >
                  {/* Card Container - Dimension parfaitement uniforme */}
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#112C3B] border border-white/10 shadow-xl transition-all duration-500 hover:border-[#07D88D]/50 hover:shadow-2xl hover:shadow-[#07D88D]/10 flex flex-col h-full">
                    
                    {/* Visual Container - Même dimension carrée (aspect-square) pour chaque projet */}
                    <div className="relative w-full aspect-square overflow-hidden bg-[#0A1B24]">
                      <Image
                        src={project.coverImage}
                        alt={`${project.title} - ${project.category} réalisé par BAOL UP GRAPHIC`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-3 sm:p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        loading={index < 6 ? 'eager' : 'lazy'}
                      />

                      {/* Dark Progressive Overlay au survol */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B24] via-[#0A1B24]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />

                      {/* Badge Catégorie Minimaliste permanent en haut à gauche */}
                      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0A1B24]/80 text-[#F2F2F2] border border-white/15 backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>

                      {/* Overlay Content révélation au hover */}
                      <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-3 group-hover:translate-y-0">
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <span className="text-xs font-mono font-bold text-[#07D88D] uppercase tracking-widest block mb-1">
                              {project.category} • {project.year}
                            </span>
                            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-sans text-white tracking-tight leading-tight">
                              {project.title}
                            </h3>
                          </div>

                          {/* Bouton Circulaire « Voir le projet ↗ » */}
                          <div className="shrink-0 w-12 h-12 rounded-full bg-[#07D88D] text-[#0A1B24] flex items-center justify-center shadow-xl shadow-[#07D88D]/30 transition-transform duration-300 hover:scale-110">
                            <ArrowUpRight className="w-6 h-6 stroke-[2.5]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Meta Bar sous la carte pour accessibilité et lisibilité permanente */}
                    <div className="p-5 flex items-center justify-between border-t border-white/5 bg-[#0D222E]">
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-[#F2F2F2] group-hover:text-[#07D88D] transition-colors truncate">
                          {project.title}
                        </h4>
                        <p className="text-xs text-[#9BB5C2] mt-0.5 font-light truncate">
                          {project.client}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9BB5C2] group-hover:text-[#07D88D] transition-colors shrink-0 ml-4">
                        <span>Voir le projet</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* =========================================================================
            CTA FINAL SPÉCIFIÉ
            « Votre marque mérite plus qu'un beau design. »
            ========================================================================= */}
        <div className="mt-32 lg:mt-48 pt-16 border-t border-white/10">
          <div className="relative rounded-3xl lg:rounded-4xl p-8 sm:p-14 lg:p-20 bg-gradient-to-br from-[#112C3B] to-[#0A1B24] border border-white/10 overflow-hidden shadow-2xl">
            {/* Décoration d'arrière-plan */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#07D88D]/15 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-[#155678]/30 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#07D88D] block mb-4">
                Prêt pour l'excellence
              </span>
              
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-sans text-white tracking-tight leading-[1.08] mb-6">
                Votre marque mérite <br className="hidden sm:block" />
                <span className="text-[#07D88D]">plus qu'un beau design.</span>
              </h2>

              <p className="text-lg sm:text-xl text-[#9BB5C2] font-light leading-relaxed mb-10 max-w-2xl">
                Construisons ensemble une identité capable de vous démarquer et de faire grandir votre impact.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-[#07D88D] hover:bg-[#05be7b] text-[#0A1B24] text-sm uppercase tracking-wider font-black px-9 py-5 rounded-full transition-all duration-300 shadow-xl shadow-[#07D88D]/25 hover:scale-105 cursor-pointer"
                >
                  <span>Démarrer un projet</span>
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm uppercase tracking-wider font-bold px-8 py-5 rounded-full transition-all duration-300 backdrop-blur-md hover:border-white/40 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366] fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* =========================================================================
          MODAL / FICHE PROJET DÉTAILLÉE (PRÉSENTATION COMPLÈTE)
          ========================================================================= */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-[#0A1B24]/90 backdrop-blur-xl"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-[#0E2533] border border-white/15 rounded-3xl shadow-2xl overflow-y-auto flex flex-col z-10 text-white"
            >
              {/* Header Modal Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between p-6 bg-[#0E2533]/90 backdrop-blur-md border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#07D88D] text-[#0A1B24]">
                    {activeProject.category}
                  </span>
                  <span className="text-xs text-[#9BB5C2] font-mono">
                    Année {activeProject.year}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/projets/${activeProject.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs text-[#07D88D] hover:underline font-bold mr-2"
                  >
                    <span>Page dédiée</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => setActiveProject(null)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Fermer la présentation"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Contenu de la fiche projet */}
              <div className="p-6 sm:p-10 lg:p-12 space-y-10">
                
                {/* Titre & Client */}
                <div>
                  <span className="text-xs font-mono font-semibold text-[#07D88D] uppercase tracking-wider block mb-2">
                    Client : {activeProject.client}
                  </span>
                  <h3 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                    {activeProject.title}
                  </h3>
                  <p className="text-lg text-[#9BB5C2] mt-4 font-light leading-relaxed max-w-3xl">
                    {activeProject.description || activeProject.excerpt}
                  </p>
                </div>

                {/* Galerie Principale d'Images */}
                <div className="space-y-6">
                  <div className="relative w-full aspect-16/10 rounded-2xl overflow-hidden bg-[#0A1B24] border border-white/10">
                    <Image
                      src={activeProject.coverImage}
                      alt={activeProject.title}
                      fill
                      className="object-contain p-4"
                    />
                  </div>

                  {/* Galerie secondaire si disponible */}
                  {activeProject.gallery && activeProject.gallery.length > 1 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeProject.gallery.slice(1).map((imgUrl, i) => (
                        <div key={i} className="relative aspect-square rounded-2xl overflow-hidden bg-[#0A1B24] border border-white/10">
                          <Image
                            src={imgUrl}
                            alt={`${activeProject.title} detail ${i + 1}`}
                            fill
                            className="object-contain p-2"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Objectif & Solution Créative */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#07D88D] mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Objectif
                    </h4>
                    <p className="text-sm text-[#9BB5C2] leading-relaxed">
                      {activeProject.challenge || "Concevoir un univers de marque distinctif, lisible et adapté aux exigences commerciales du marché."}
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#07D88D] mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Solution Créative
                    </h4>
                    <p className="text-sm text-[#9BB5C2] leading-relaxed">
                      {activeProject.solution || "Création d'une direction artistique sur-mesure combinant typographie d'autorité, contrastes étudiés et supports optimisés."}
                    </p>
                  </div>
                </div>

                {/* Navigation Projet Précédent / Suivant */}
                <div className="pt-8 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => navigateModal(-1)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#9BB5C2] hover:text-[#07D88D] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Projet précédent</span>
                  </button>

                  <button
                    onClick={() => navigateModal(1)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#9BB5C2] hover:text-[#07D88D] transition-colors cursor-pointer"
                  >
                    <span>Projet suivant</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
