import PortfolioSection from '@/components/sections/PortfolioSection';

export const metadata = {
  title: 'Réalisations — BAOL UP GRAPHIC | Portfolio',
  description: 'Explorez l’ensemble de nos projets en Branding, Packaging, Affiches, Web et Motion Design.',
};

export default function ProjectsPage() {
  return (
    <main className="pt-24 pb-20">
      <PortfolioSection />
    </main>
  );
}
