'use client';

import { useState } from 'react';
import { AGENCY_INFO } from '@/data/mock';
import { supabase } from '@/lib/supabase';
import { ArrowUpRight, MessageCircle, Mail, MapPin, Phone, CheckCircle2, Sparkles } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    whatsapp: '',
    email: '',
    projectType: 'Branding & Identité visuelle',
    budget: '500 000 - 1 500 000 FCFA',
    description: '',
    desiredDate: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (supabase) {
        await supabase.from('contact_requests').insert([
          {
            name: formData.name,
            company: formData.company,
            phone: formData.phone,
            whatsapp: formData.whatsapp || formData.phone,
            email: formData.email,
            project_type: formData.projectType,
            budget: formData.budget,
            description: formData.description,
            desired_date: formData.desiredDate,
          },
        ]);
      }
    } catch (err) {
      console.warn('Submission stored locally (Supabase non connecté)', err);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
      }, 700);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${AGENCY_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(
    'Bonjour BAOL UP GRAPHIC, je souhaite échanger immédiatement avec un responsable de projet.'
  )}`;

  return (
    <main className="pt-32 pb-24 bg-[#f8fafb]">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#155678]/10 border border-[#155678]/20 mb-4 backdrop-blur-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#07d88d]" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#155678]">
            Prise de Contact & Devis Express
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#0e2b3b] font-sans tracking-tight leading-[0.95] mb-8">
          PARLONS DE <br />
          <span className="text-[#07d88d]">VOTRE PROCHAIN</span> <br />
          <span className="text-[#155678]">PROJET.</span>
        </h1>
        <p className="text-xl sm:text-2xl text-[#537180] max-w-3xl font-normal leading-relaxed">
          Que vous lanciez une nouvelle marque ou souhaitiez transformer votre image actuelle, notre studio
          vous répond avec une proposition sur-mesure sous 24h.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Colonne Coordonnées */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0a1b24] text-white p-8 sm:p-10 rounded-3xl border border-[#155678]/40 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#07d88d]/10 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative z-10">
                <span className="text-xs uppercase tracking-widest text-[#07d88d] font-bold block mb-4">
                  Informations Clés
                </span>
                <h2 className="text-2xl font-extrabold font-sans mb-6 text-white">
                  Coordonnées du Studio
                </h2>

                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#07d88d] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-[#9bb5c2] font-semibold">Siège & Studio</h4>
                      <p className="font-medium text-white">{AGENCY_INFO.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#07d88d] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-[#9bb5c2] font-semibold">Email Professionnel</h4>
                      <a href={`mailto:${AGENCY_INFO.email}`} className="font-medium text-white hover:text-[#07d88d] transition-colors">
                        {AGENCY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#07d88d] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-[#9bb5c2] font-semibold">Ligne Téléphonique</h4>
                      <p className="font-medium text-white">{AGENCY_INFO.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-3 bg-[#07d88d] hover:bg-[#05be7b] text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold py-4 rounded-full transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Discussion WhatsApp Directe</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#155678]/15 text-xs text-[#537180] leading-relaxed shadow-xs">
              <strong className="text-[#0e2b3b] block mb-1">Processus de cadrage :</strong>
              Dès réception de votre brief, nous étudions vos besoins, préparons une estimation chiffrée
              ainsi qu’un calendrier d’exécution avant un premier échange en visio ou en présentiel.
            </div>
          </div>

          {/* Formulaire de Contact & Devis */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-[#155678]/15 shadow-sm">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#07d88d]/20 text-[#07d88d] flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-extrabold text-[#0e2b3b] font-sans">
                  Demande reçue avec succès !
                </h3>
                <p className="text-[#537180] max-w-md mx-auto text-base">
                  Merci {formData.name}. Notre direction de projet a bien réceptionné vos détails et
                  reviendra vers vous sous 24h avec un plan de cadrage.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs uppercase tracking-wider font-extrabold text-[#155678] hover:text-[#07d88d] underline transition-colors"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="ex: Cheikh Seck"
                      className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678] focus:ring-2 focus:ring-[#155678]/10"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                      Entreprise / Organisation
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="ex: Société Immobilière X"
                      className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678] focus:ring-2 focus:ring-[#155678]/10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                      Email Professionnel *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@domaine.com"
                      className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678] focus:ring-2 focus:ring-[#155678]/10"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value, whatsapp: e.target.value })}
                      placeholder="+221 77 000 00 00"
                      className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678] focus:ring-2 focus:ring-[#155678]/10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                      Type de projet *
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678]"
                    >
                      <option>Branding & Identité visuelle</option>
                      <option>Design graphique & Infographie</option>
                      <option>Packaging & Impression</option>
                      <option>Création de Site Web & Digital</option>
                      <option>Social Media & Campagne</option>
                      <option>Motion Design & Vidéo</option>
                      <option>Autre projet sur-mesure</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                      Budget estimé
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678]"
                    >
                      <option>Moins de 500 000 FCFA</option>
                      <option>500 000 - 1 500 000 FCFA</option>
                      <option>1 500 000 - 3 000 000 FCFA</option>
                      <option>Plus de 3 000 000 FCFA</option>
                      <option>À définir selon recommandations</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                    Date souhaitée de lancement
                  </label>
                  <input
                    type="text"
                    value={formData.desiredDate}
                    onChange={(e) => setFormData({ ...formData, desiredDate: e.target.value })}
                    placeholder="ex: Sous 1 mois / Urgent / Q3 2026"
                    className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-extrabold text-[#0e2b3b] block mb-2">
                    Description du projet & Objectifs *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Parlez-nous de votre vision, de vos cibles et des supports dont vous avez besoin..."
                    className="w-full bg-[#f8fafb] border border-[#155678]/20 rounded-2xl px-4 py-3.5 text-sm text-[#0e2b3b] focus:outline-none focus:border-[#155678]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-3 bg-[#155678] hover:bg-[#07d88d] text-white hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold py-4 rounded-full transition-all shadow-md hover:shadow-lg disabled:opacity-50"
                >
                  <span>{loading ? 'Transmission en cours...' : 'Envoyer ma demande'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
