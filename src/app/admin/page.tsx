'use client';

import { useState } from 'react';
import { PROJECTS_DATA, BLOG_POSTS, TESTIMONIALS_DATA } from '@/data/mock';
import { LayoutDashboard, FolderKanban, FileText, MessageSquare, Plus, Lock, CheckCircle2, Trash2 } from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'blog' | 'testimonials' | 'settings'>('projects');

  const [projectsList, setProjectsList] = useState(PROJECTS_DATA);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newCategory, setNewCategory] = useState<'Branding' | 'Affiches' | 'Packaging' | 'Web' | 'Digital' | 'Motion'>('Branding');
  const [newYear, setNewYear] = useState('2026');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'baol2026' || password === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Mot de passe administrateur incorrect (Utilisez "baol2026" pour la démo)');
    }
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const createdProject = {
      id: String(Date.now()),
      title: newTitle,
      slug,
      client: newClient,
      category: newCategory,
      year: newYear,
      excerpt: 'Nouveau projet ajouté via l’espace d’administration.',
      description: 'Description détaillée du projet.',
      challenge: 'Défi de marque.',
      solution: 'Direction artistique & solution mise en place.',
      artDirection: 'Palette sur-mesure.',
      results: 'Objectifs atteints avec succès.',
      coverImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1200&auto=format&fit=crop',
      gallery: [],
      mockupImages: [],
      featured: true,
      tags: [newCategory],
    };

    setProjectsList([createdProject, ...projectsList]);
    setShowAddProjectModal(false);
    setNewTitle('');
    setNewClient('');
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer ce projet ?')) {
      setProjectsList(projectsList.filter((p) => p.id !== id));
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen pt-36 pb-20 bg-[#0a0a0c] text-white flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#ff5e14]/20 border border-[#ff5e14]/40 flex items-center justify-center text-[#ff5e14] mx-auto mb-6">
            <Lock className="w-6 h-6" />
          </div>

          <h1 className="text-2xl font-extrabold font-sans mb-2">
            Espace Administration
          </h1>
          <p className="text-xs text-neutral-400 mb-8">
            Connectez-vous pour gérer les réalisations, articles, témoignages et demandes de contact de BAOL UP GRAPHIC.
          </p>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="text-xs uppercase tracking-wider text-neutral-400 font-semibold block mb-2">
                Mot de passe d’accès (Démo : baol2026)
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/15 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff5e14]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#ff5e14] hover:bg-[#e04b08] text-white text-xs uppercase tracking-wider font-bold py-4 rounded-full transition-all shadow-md mt-2"
            >
              Déverrouiller le Dashboard
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-20 bg-[#f4f4ee]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ff5e14] mb-1">
              <span className="w-2 h-2 rounded-full bg-[#10b981]" />
              <span>Session Administrateur Active</span>
            </div>
            <h1 className="text-3xl font-extrabold text-neutral-950 font-sans">
              Dashboard BAOL UP Studio
            </h1>
          </div>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-100"
          >
            Déconnexion
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
          <button
            onClick={() => setActiveTab('projects')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'projects'
                ? 'bg-neutral-950 text-white shadow-sm'
                : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <FolderKanban className="w-4 h-4" />
            <span>Projets ({projectsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('blog')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'blog'
                ? 'bg-neutral-950 text-white shadow-sm'
                : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Articles Blog ({BLOG_POSTS.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'testimonials'
                ? 'bg-neutral-950 text-white shadow-sm'
                : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Témoignages ({TESTIMONIALS_DATA.length})</span>
          </button>
        </div>

        {/* Onglet Projets */}
        {activeTab === 'projects' && (
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-6 border-b border-neutral-100 mb-6">
              <h2 className="text-xl font-bold font-sans text-neutral-950">
                Gestion des Réalisations & Études de Cas
              </h2>
              <button
                onClick={() => setShowAddProjectModal(true)}
                className="inline-flex items-center gap-2 bg-[#ff5e14] hover:bg-[#e04b08] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-full shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Nouveau Projet</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400 text-xs uppercase tracking-wider">
                    <th className="pb-3">Titre</th>
                    <th className="pb-3">Client</th>
                    <th className="pb-3">Catégorie</th>
                    <th className="pb-3">Année</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {projectsList.map((p) => (
                    <tr key={p.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="py-4 font-bold text-neutral-950">{p.title}</td>
                      <td className="py-4 text-neutral-600">{p.client}</td>
                      <td className="py-4">
                        <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800">
                          {p.category}
                        </span>
                      </td>
                      <td className="py-4 font-mono text-neutral-500">{p.year}</td>
                      <td className="py-4 text-right">
                        <button
                          onClick={() => handleDeleteProject(p.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                          title="Supprimer le projet"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Onglet Blog */}
        {activeTab === 'blog' && (
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold font-sans text-neutral-950 mb-6">
              Articles publiés
            </h2>
            <div className="space-y-4">
              {BLOG_POSTS.map((post) => (
                <div key={post.id} className="p-4 rounded-2xl border border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#ff5e14] block mb-1">
                      {post.category} • {post.date}
                    </span>
                    <h3 className="text-base font-bold text-neutral-950">{post.title}</h3>
                  </div>
                  <span className="text-xs text-neutral-400">{post.readTime}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Onglet Témoignages */}
        {activeTab === 'testimonials' && (
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold font-sans text-neutral-950 mb-6">
              Témoignages clients enregistrés
            </h2>
            <div className="space-y-4">
              {TESTIMONIALS_DATA.map((t) => (
                <div key={t.id} className="p-4 rounded-2xl border border-neutral-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-neutral-950">{t.name} ({t.company})</span>
                    <span className="text-xs text-[#ff5e14] font-bold">5 étoiles</span>
                  </div>
                  <p className="text-sm text-neutral-600 italic">« {t.quote} »</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal Ajout Projet */}
      {showAddProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-extrabold text-neutral-950 mb-4 font-sans">
              Ajouter un projet
            </h3>
            <form onSubmit={handleAddProject} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-neutral-600 block mb-1">Titre</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="ex: Royal Dakar Hotel"
                  className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-neutral-600 block mb-1">Client</label>
                <input
                  type="text"
                  required
                  value={newClient}
                  onChange={(e) => setNewClient(e.target.value)}
                  placeholder="ex: Groupe Hôtelier"
                  className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-neutral-600 block mb-1">Catégorie</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm"
                >
                  <option value="Branding">Branding</option>
                  <option value="Packaging">Packaging</option>
                  <option value="Web">Web</option>
                  <option value="Affiches">Affiches</option>
                  <option value="Digital">Digital</option>
                  <option value="Motion">Motion</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-neutral-600 block mb-1">Année</label>
                <input
                  type="text"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                  className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddProjectModal(false)}
                  className="px-4 py-2 text-xs font-bold uppercase rounded-full text-neutral-600 hover:bg-neutral-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold uppercase rounded-full bg-[#ff5e14] text-white hover:bg-[#e04b08]"
                >
                  Créer le projet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
