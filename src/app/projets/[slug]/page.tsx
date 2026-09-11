import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/data/mock';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug);
  if (!project) return { title: 'Projet introuvable' };

  return {
    title: `${project.title} — Étude de cas | BAOL UP GRAPHIC`,
    description: project.excerpt,
  };
}

export default async function SingleProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const nextProject = PROJECTS_DATA.find((p) => p.slug === project.nextSlug) || PROJECTS_DATA[0];

  return (
    <main className="pt-28 pb-32 bg-[#f8fafb]">
      {/* Navigation retour */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-8">
        <Link
          href="/projets"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-extrabold text-[#537180] hover:text-[#155678] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux réalisations</span>
        </Link>
      </div>

      {/* Hero Plein Écran de l'Étude de Cas */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#155678] text-white shadow-xs">
            {project.category}
          </span>
          <span className="text-xs text-[#537180] font-mono font-bold">• Année {project.year}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black text-[#0e2b3b] font-sans tracking-tight leading-[0.95] mb-8">
          {project.title}
        </h1>

        <p className="text-xl sm:text-2xl text-[#537180] max-w-3xl leading-relaxed mb-12">
          {project.excerpt}
        </p>

        {/* Métadonnées Client / Année / Rôle */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-y border-[#155678]/15">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#537180] font-semibold block mb-1">Client</span>
            <span className="text-sm font-bold text-[#0e2b3b]">{project.client}</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#537180] font-semibold block mb-1">Catégorie</span>
            <span className="text-sm font-bold text-[#155678]">{project.category}</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#537180] font-semibold block mb-1">Année</span>
            <span className="text-sm font-bold font-mono text-[#0e2b3b]">{project.year}</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#537180] font-semibold block mb-1">Mission</span>
            <span className="text-sm font-bold text-[#0e2b3b]">{project.tags.join(', ')}</span>
          </div>
        </div>
      </section>

      {/* Grande Image de Couverture */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="relative h-[420px] sm:h-[620px] rounded-3xl overflow-hidden border border-[#155678]/20 shadow-2xl bg-[#0a1b24]">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      </section>

      {/* Présentation / Problématique / Solution / Direction Artistique */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 mb-24 space-y-16">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#155678] block mb-3">
            Contexte & Enjeux
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e2b3b] font-sans mb-4">
            Le Défi à Relever
          </h2>
          <p className="text-[#537180] text-lg leading-relaxed">
            {project.challenge}
          </p>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-[#0a1b24] text-white shadow-xl border border-[#155678]/40">
          <span className="text-xs font-bold uppercase tracking-widest text-[#07d88d] block mb-3">
            Notre Approche
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-sans mb-4 text-white">
            La Solution Créative BAOL UP
          </h2>
          <p className="text-[#9bb5c2] text-lg leading-relaxed mb-6">
            {project.solution}
          </p>
          <div className="pt-6 border-t border-white/10">
            <span className="text-xs uppercase tracking-widest text-[#07d88d] block mb-2 font-bold">
              Direction Artistique Déployée
            </span>
            <p className="text-sm text-white font-medium">{project.artDirection}</p>
          </div>
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#155678] block mb-3">
            Impact Réel
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e2b3b] font-sans mb-4">
            Résultats Obtenus
          </h2>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#07d88d]/15 border border-[#07d88d]/30">
            <CheckCircle2 className="w-6 h-6 text-[#07d88d] shrink-0 mt-0.5" />
            <p className="text-[#0e2b3b] font-semibold text-base sm:text-lg">
              {project.results}
            </p>
          </div>
        </div>
      </section>

      {/* Galerie de Mockups */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {project.gallery.map((img, idx) => (
            <div
              key={idx}
              className="relative h-[360px] sm:h-[480px] rounded-3xl overflow-hidden border border-[#155678]/20 shadow-md bg-[#0a1b24]"
            >
              <Image
                src={img}
                alt={`${project.title} gallery asset ${idx + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Projet Suivant */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 border-t border-[#155678]/15">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 bg-white p-8 sm:p-12 rounded-3xl border border-[#155678]/15 shadow-sm">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#537180] font-bold block mb-2">
              Projet Suivant
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-[#0e2b3b] font-sans">
              {nextProject.title}
            </h3>
            <p className="text-xs text-[#155678] font-mono mt-1 font-bold">{nextProject.category}</p>
          </div>

          <Link
            href={`/projets/${nextProject.slug}`}
            className="inline-flex items-center gap-3 bg-[#155678] hover:bg-[#07d88d] text-white hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg shrink-0"
          >
            <span>Découvrir l’étude de cas</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
