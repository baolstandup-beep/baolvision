import { Search, Compass, Palette, PackageCheck } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      num: '01',
      title: 'Découverte',
      desc: 'Comprendre la marque, son marché, sa cible et ses objectifs prioritaires pour bâtir un brief sans angle mort.',
      icon: Search,
    },
    {
      num: '02',
      title: 'Stratégie',
      desc: 'Définir une direction créative cohérente, concevoir le positionnement et sélectionner l’univers esthétique.',
      icon: Compass,
    },
    {
      num: '03',
      title: 'Création',
      desc: 'Transformer les idées en expériences visuelles percutantes, prototypes haute fidélité et itérations validées.',
      icon: Palette,
    },
    {
      num: '04',
      title: 'Livraison',
      desc: 'Préparer tous les fichiers prêts pour le print, les assets digitaux haute résolution et les brand guidelines complètes.',
      icon: PackageCheck,
    },
  ];

  return (
    <section className="py-24 lg:py-36 bg-[#f0f4f7] relative border-y border-[#155678]/15">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#155678]/20 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#155678] block mb-3">
              Notre Méthode
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e2b3b] font-sans tracking-tight">
              Notre manière de travailler
            </h2>
          </div>
          <p className="text-[#537180] text-base max-w-md">
            Un cheminement méthodique et transparent garantissant un haut niveau de finition et le respect absolu de vos délais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white p-8 rounded-3xl border border-[#155678]/15 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold font-mono text-[#07d88d]">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#155678]/10 flex items-center justify-center text-[#155678]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#0e2b3b] mb-3 font-sans">
                    {step.title}
                  </h3>
                  <p className="text-[#537180] text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
