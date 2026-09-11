import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { AGENCY_INFO } from '@/data/mock';

export const metadata = {
  title: 'À Propos — BAOL UP GRAPHIC | Agence Créative',
  description: 'Découvrez l’histoire, la vision, la mission et les valeurs de l’agence créative BAOL UP GRAPHIC.',
};

export default function AboutPage() {
  const values = [
    {
      title: 'Audace Créative',
      desc: 'Refuser les modèles préfabriqués. Nous concevons chaque marque comme un chef-d’œuvre singulier.',
    },
    {
      title: 'Excellence Technique',
      desc: 'Rigueur absolue sur la chaîne graphique, de la colorimétrie CMJN au code web épuré.',
    },
    {
      title: 'Ancrage & Universalité',
      desc: 'Fiers de nos racines à Touba et au Sénégal, nos créations répondent aux standards internationaux.',
    },
    {
      title: 'Impact Commercial',
      desc: 'Le design au service du business : valoriser, convertir et pérenniser votre image.',
    },
  ];

  return (
    <main className="pt-32 pb-24 bg-[#f8fafb]">
      {/* Hero Éditorial À Propos */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#155678]/10 border border-[#155678]/20 mb-4 backdrop-blur-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#07d88d]" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#155678]">
            Qui Sommes-Nous
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#0e2b3b] font-sans tracking-tight leading-[0.95] mb-8">
          DES IDÉES. <br />
          <span className="text-[#07d88d]">DU DESIGN.</span> <br />
          <span className="text-[#155678]">DE L’IMPACT.</span>
        </h1>
        <p className="text-xl sm:text-2xl text-[#537180] max-w-3xl font-normal leading-relaxed">
          Née au cœur du Sénégal avec une ambition internationale, BAOL UP GRAPHIC allie sensibilité
          culturelle, modernité graphique et technologies de pointe pour créer des identités durables.
        </p>
      </section>

      {/* Grand Visuel Studio & Logo Officiel */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="relative h-[400px] sm:h-[550px] rounded-3xl overflow-hidden border border-[#155678]/20 shadow-2xl bg-[#155678]">
          <Image
            src="/logo-baolup.png"
            alt="Logo et Studio BAOL UP GRAPHIC"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0a1b24]/40" />
          <div className="absolute bottom-8 left-8 right-8 text-white flex flex-col sm:flex-row justify-between items-end gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#07d88d] font-bold block mb-1">
                Atelier & Studio de Création
              </span>
              <p className="text-lg font-bold">Touba & Dakar — Sénégal</p>
            </div>
            <div className="text-xs text-white/90 bg-[#0a1b24]/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              Plus de 100 projets façonnés avec passion
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#155678]/15 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-widest text-[#155678] block mb-3">
              Notre Mission
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e2b3b] font-sans mb-4">
              Donner aux entreprises africaines l’autorité visuelle qu’elles méritent.
            </h2>
            <p className="text-[#537180] leading-relaxed text-base">
              Trop de projets remarquables souffrent d’un déficit d’image. Notre rôle est de révéler la
              vraie valeur de vos produits et services grâce à un branding sans compromis et des supports
              imprimés et digitaux de haut standing.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#155678]/15 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-widest text-[#155678] block mb-3">
              Notre Vision
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e2b3b] font-sans mb-4">
              Devenir l’agence créative de référence en Afrique de l’Ouest.
            </h2>
            <p className="text-[#537180] leading-relaxed text-base">
              Nous construisons un pôle d’excellence où le talent graphique local fusionne avec les outils
              d’intelligence artificielle et les standards digitaux les plus pointus pour accompagner les
              marques à chaque étape de leur expansion.
            </p>
          </div>
        </div>
      </section>

      {/* Valeurs - Bloc Sombre Signature #0A1B24 */}
      <section className="bg-[#0a1b24] text-white py-24 my-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#07d88d]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="max-w-xl mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#07d88d] block mb-3">
              Ce qui nous guide
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-sans text-white">
              Nos Valeurs Fondamentales
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-[#112c3b]/80 border border-[#155678]/40 p-8 rounded-3xl hover:border-[#07d88d]/60 transition-colors">
                <span className="text-2xl font-mono text-[#07d88d] font-extrabold block mb-4">
                  0{i + 1}
                </span>
                <h3 className="text-xl font-bold font-sans text-white mb-3">{v.title}</h3>
                <p className="text-xs text-[#9bb5c2] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0e2b3b] font-sans mb-6">
          Prêt à collaborer avec notre studio ?
        </h2>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 bg-[#155678] hover:bg-[#07d88d] text-white hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-8 py-4 rounded-full transition-all shadow-md hover:shadow-lg"
        >
          <span>Parlons de votre projet</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </main>
  );
}
