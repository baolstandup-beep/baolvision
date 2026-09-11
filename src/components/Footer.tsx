import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { AGENCY_INFO } from '@/data/mock';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const servicesList = [
    { label: 'Branding & Identité visuelle', href: '/services#branding' },
    { label: 'Design graphique & Infographie', href: '/services#design-graphique' },
    { label: 'Packaging & Impression', href: '/services#packaging' },
    { label: 'Web & Digital UI/UX', href: '/services#web-digital' },
    { label: 'Communication digitale & Social', href: '/services#communication-digitale' },
    { label: 'Photo, Vidéo & Motion Design', href: '/services#photo-video' },
  ];

  const socialLinks = [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
    { label: 'Behance', href: 'https://behance.net' },
  ];

  return (
    <footer className="bg-[#0a1b24] text-white pt-24 pb-12 border-t border-[#155678]/25 relative overflow-hidden">
      {/* Halo subtil aux couleurs officielles de la marque */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#07d88d]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#155678]/25 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Bio avec logo officiel */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3.5 mb-6">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-lg border border-white/15 bg-[#155678]">
                  <Image
                    src="/logo-baolup.png"
                    alt="Logo BAOL UP GRAPHIC"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold tracking-tight text-2xl uppercase font-sans text-white">
                    BAOL<span className="text-[#07d88d]">UP</span>
                  </span>
                  <span className="text-[10px] tracking-[0.25em] text-[#07d88d] uppercase font-bold">
                    GRAPHIC
                  </span>
                </div>
              </Link>

              <p className="text-xl font-bold text-white/95 leading-snug mb-4 max-w-md">
                Donnez vie à votre image. <br />
                <span className="text-[#07d88d]">Faites grandir votre impact.</span>
              </p>
              <p className="text-sm text-[#9bb5c2] leading-relaxed max-w-sm">
                Studio créatif sénégalais d’envergure internationale. Nous accompagnons les marques, institutions et créateurs audacieux dans la création d’identités mémorables.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 flex flex-col gap-1.5">
              <span className="text-xs uppercase tracking-widest text-[#07d88d] font-bold">Localisation</span>
              <span className="text-sm text-neutral-200 font-medium">{AGENCY_INFO.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#07d88d] font-extrabold mb-6">
              Navigation
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li><Link href="/" className="text-neutral-300 hover:text-white transition-colors">Accueil</Link></li>
              <li><Link href="/a-propos" className="text-neutral-300 hover:text-white transition-colors">À propos</Link></li>
              <li><Link href="/services" className="text-neutral-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/projets" className="text-neutral-300 hover:text-white transition-colors">Réalisations</Link></li>
              <li><Link href="/formations" className="text-neutral-300 hover:text-white transition-colors">Formations</Link></li>
              <li><Link href="/blog" className="text-neutral-300 hover:text-white transition-colors">Blog & Insights</Link></li>
              <li><Link href="/contact" className="text-neutral-300 hover:text-white transition-colors">Contact & Devis</Link></li>
              <li><Link href="/admin" className="text-neutral-500 hover:text-neutral-300 text-xs transition-colors">Espace Admin ↗</Link></li>
            </ul>
          </div>

          {/* Expertises */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#07d88d] font-extrabold mb-6">
              Expertises
            </h4>
            <ul className="space-y-3.5 text-sm">
              {servicesList.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="text-neutral-300 hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Réseaux & Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#07d88d] font-extrabold mb-6">
              Connexion
            </h4>
            <ul className="space-y-3.5 text-sm mb-8">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#07d88d] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="bg-[#112c3b] border border-[#155678]/40 rounded-2xl p-5">
              <span className="text-xs text-[#9bb5c2] block mb-1">Échange direct</span>
              <a
                href={`https://wa.me/${AGENCY_INFO.whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-white hover:text-[#07d88d] transition-colors flex items-center gap-2"
              >
                <span>WhatsApp Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#07d88d]" />
              </a>
            </div>
          </div>
        </div>

        {/* Barre inférieure */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9bb5c2]">
          <p>© {currentYear} BAOL UP GRAPHIC. Tous droits réservés.</p>
          <p className="flex items-center gap-1">
            Studio Créatif Officiel • <span className="text-white">Touba & Dakar, Sénégal 🇸🇳</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
