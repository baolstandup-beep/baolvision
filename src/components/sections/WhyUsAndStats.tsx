import { AGENCY_INFO } from '@/data/mock';
import { Award, Target, Gem, Handshake, Cpu } from 'lucide-react';

export default function WhyUsAndStats() {
  const reasons = [
    {
      title: 'Direction Artistique Sur-Mesure',
      desc: 'Aucun template générique : une signature visuelle propriétaire et exclusive qui vous détache de la concurrence.',
      icon: Award,
    },
    {
      title: 'Design Orienté Conversion',
      desc: 'Chaque choix typographique, colorimétrique et ergonomique est pensé pour maximiser la mémorisation et la vente.',
      icon: Target,
    },
    {
      title: 'Excellence d’Exécution',
      desc: 'Contrôle qualité rigoureux sur toute la chaîne graphique, de la chromie prépresse aux performances de code web.',
      icon: Gem,
    },
    {
      title: 'Partenariat Stratégique',
      desc: 'Un interlocuteur dédié vous conseille du brief jusqu’au déploiement de vos campagnes et de votre plateforme.',
      icon: Handshake,
    },
    {
      title: 'Innovation & IA Générative',
      desc: 'Intégration d’outils d’IA de pointe pour accélérer les phases d’exploration et livrer des concepts avant-gardistes.',
      icon: Cpu,
    },
  ];

  return (
    <section className="bg-[#0a1b24] text-white py-24 lg:py-36 relative overflow-hidden">
      {/* Halos aux teintes de la marque */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#07d88d]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#155678]/25 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Partie 1 : Pourquoi Nous */}
        <div className="mb-24">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#07d88d] block mb-3">
              Valeur Ajoutée & Avantages Compétitifs
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans tracking-tight text-white">
              Pourquoi confier votre image à BAOL UP GRAPHIC ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {reasons.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#112c3b]/80 border border-[#155678]/40 p-6 rounded-3xl hover:border-[#07d88d]/60 hover:bg-[#112c3b] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#07d88d]/15 border border-[#07d88d]/30 flex items-center justify-center text-[#07d88d] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold font-sans text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-[#9bb5c2] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Partie 2 : Statistiques Chiffrées */}
        <div className="pt-16 border-t border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {AGENCY_INFO.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-sans tracking-tight mb-2">
                  <span className="text-[#07d88d]">{stat.value.slice(0, -1)}</span>
                  {stat.value.slice(-1)}
                </span>
                <span className="text-xs sm:text-sm text-[#9bb5c2] uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
