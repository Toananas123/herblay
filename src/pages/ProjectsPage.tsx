import { useState } from 'react';
import { Home as HomeIcon, ChevronRight, ArrowRight, Phone } from 'lucide-react';
import { PROJECTS, SITE_INFO, ProjectItem } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface ProjectsPageProps {
  onNavigate: (route: string) => void;
}

const FILTERS: { id: 'all' | ProjectItem['category']; label: string }[] = [
  { id: 'all', label: 'Tous les exemples' },
  { id: 'couverture', label: 'Couverture' },
  { id: 'zinguerie', label: 'Zinguerie & Industriel' },
  { id: 'charpente', label: 'Charpente & Isolation' },
  { id: 'facade', label: 'Façade' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | ProjectItem['category']>('all');

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <section className="bg-ardoise-950 text-white border-b-4 border-cuivre-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-slate-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-cuivre-400 font-semibold">Réalisations</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Réalisations de couverture, zinguerie, charpente et façade (95)
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Galerie classée par métier pour remplacer les visuels génériques par des légendes claires et locales. Les photographies avant/après réelles de {SITE_INFO.brandName} seront intégrées après validation.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-cuivre-600 text-white border-cuivre-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-cuivre-400 hover:text-ardoise-950'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      <span className="text-cuivre-700 font-bold">{project.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <a
                        href={`/couvreur-${project.citySlug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/couvreur-${project.citySlug}`);
                        }}
                        className="hover:text-cuivre-700 hover:underline"
                      >
                        {project.city}
                      </a>
                    </p>
                    <h2 className="font-display font-bold text-xl text-ardoise-950 mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {project.summary}
                    </p>
                    <p className="text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded px-3 py-2">
                      Objectif : {project.beforeAfterNote}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-600">{project.details[0]}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact-devis')}
                    className="font-bold text-cuivre-700 hover:text-cuivre-800 inline-flex items-center gap-1"
                  >
                    Devis similaire
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-cuivre-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-1.5">
              Un projet similaire à Herblay-sur-Seine ou dans le Val-d’Oise ?
            </h2>
            <p className="text-cuivre-100 text-sm sm:text-base">
              Visite sur place annoncée sous 48 h et devis gratuit.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-ardoise-950 hover:bg-ardoise-900 text-white font-bold text-sm rounded tabular-nums"
            >
              <Phone className="w-4 h-4 text-cuivre-400" />
              {SITE_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact-devis')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-ardoise-950 font-bold text-sm rounded"
            >
              Demander un devis
              <ArrowRight className="w-4 h-4 text-cuivre-600" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
