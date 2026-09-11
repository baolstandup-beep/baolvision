'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/a-propos' },
    { label: 'Services', href: '/services' },
    { label: 'Réalisations', href: '/projets' },
    { label: 'Formations', href: '/formations' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#f8fafb]/90 backdrop-blur-md border-b border-[#155678]/10 shadow-sm'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Logo Officiel BAOL UP GRAPHIC */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-md shadow-[#155678]/25 group-hover:scale-105 transition-transform duration-300 border border-[#155678]/20 bg-[#155678]">
              <Image
                src="/logo-baolup.png"
                alt="Logo BAOL UP GRAPHIC"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-tight text-xl leading-none uppercase font-sans text-[#155678]">
                BAOL<span className="text-[#07d88d]">UP</span>
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#537180] uppercase font-bold mt-0.5">
                GRAPHIC
              </span>
            </div>
          </Link>

          {/* Liens de navigation Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-tight transition-colors duration-200 relative py-1 ${
                    isActive
                      ? 'text-[#155678] font-bold'
                      : 'text-[#537180] hover:text-[#155678]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#07d88d] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#155678] hover:bg-[#07d88d] text-white hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-6 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <span>Démarrer un projet</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Bouton Menu Mobile */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="/contact"
              className="text-xs uppercase tracking-wider font-bold bg-[#07d88d] text-[#0a1b24] px-3.5 py-2 rounded-full font-sans"
            >
              Devis
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-[#155678] rounded-lg hover:bg-[#155678]/10"
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile Plein Écran */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0a1b24] text-white flex flex-col justify-between p-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/20 bg-[#155678]">
                <Image
                  src="/logo-baolup.png"
                  alt="Logo BAOL UP GRAPHIC"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-extrabold tracking-tight text-xl uppercase font-sans">
                BAOL<span className="text-[#07d88d]">UP</span> GRAPHIC
              </span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white/70 hover:text-white rounded-full bg-white/5"
              aria-label="Fermer le menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-5 my-auto">
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-extrabold tracking-tight text-white/90 hover:text-[#07d88d] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-white/30 font-mono">0{idx + 1}</span>
              </Link>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-[#07d88d] text-[#0a1b24] text-sm font-extrabold uppercase tracking-wider py-4 rounded-full"
            >
              Démarrer un projet maintenant
            </Link>
            <div className="text-xs text-white/60 text-center flex justify-between">
              <span>Touba — Sénégal</span>
              <span>contact@baolupgraphic.sn</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
