import { Home as HomeIcon, ChevronRight, ArrowRight, Phone, MapPin } from 'lucide-react';
import { CITIES } from '../data/citiesData';
import { SITE_INFO, OTHER_COMMUNES } from '../data/siteData';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';

interface ServiceAreaPageProps {
  onNavigate: (route: string) => void;
}

export function ServiceAreaPage({ onNavigate }: ServiceAreaPageProps) {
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
            <span className="text-cuivre-400 font-semibold">Zone d’intervention</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Zone d’intervention autour d’Herblay-sur-Seine (95 / 78)
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {SITE_INFO.brandName} intervient à Herblay-sur-Seine (95220) et dans les communes voisines du Val-d’Oise et des Yvelines. Le site actuel mentionne également une couverture plus large en Île-de-France (à confirmer selon le chantier).
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveZoneMap onNavigate={onNavigate} />
        </div>
      </section>

      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-bold text-cuivre-700 mb-1.5">Pages locales dédiées</p>
            <h2 className="font-display font-extrabold text-3xl text-ardoise-950">
              Nos 8 communes prioritaires
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Cliquez sur votre commune pour retrouver le détail des travaux proposés, les quartiers couverts et demander un devis pré-rempli.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-ardoise-900 text-white">
                <tr>
                  <th className="py-3.5 px-4 font-display font-bold">Commune</th>
                  <th className="py-3.5 px-4 font-display font-bold">Code postal</th>
                  <th className="py-3.5 px-4 font-display font-bold">Département</th>
                  <th className="py-3.5 px-4 font-display font-bold">Distance / Temps</th>
                  <th className="py-3.5 px-4 font-display font-bold">Recherches locales</th>
                  <th className="py-3.5 px-4 font-display font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {CITIES.map((city) => (
                  <tr key={city.slug} className="hover:bg-cuivre-50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-ardoise-950 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-cuivre-600 shrink-0" />
                        {city.name}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 tabular-nums text-slate-700">{city.postalCode}</td>
                    <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{city.department}</td>
                    <td className="py-3.5 px-4 tabular-nums text-slate-600 whitespace-nowrap">
                      {city.distanceFromBase} · {city.driveTime}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 text-xs max-w-xs">
                      {city.targetKeywords.slice(0, 2).join(', ')}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <a
                        href={city.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(city.route);
                        }}
                        className="inline-flex items-center gap-1 text-cuivre-700 hover:text-cuivre-800 font-bold text-xs"
                      >
                        Voir la page
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-1.5">
            <p className="text-xs font-bold text-ardoise-950">
              Autres communes mentionnées dans le secteur :
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {OTHER_COMMUNES.map((c) => `${c.name} (${c.dept})`).join(' · ')} — ainsi que l’Île-de-France selon le chantier.
            </p>
            <p className="text-xs text-slate-500">{SITE_INFO.secondaryAddressNote}</p>
          </div>

          <div className="mt-8 bg-ardoise-950 text-white rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl mb-1.5">
                Votre commune se trouve à proximité ?
              </h3>
              <p className="text-sm text-slate-300">
                Appelez-nous au{' '}
                <span className="tabular-nums font-semibold text-white">{SITE_INFO.phoneDisplay}</span>{' '}
                pour confirmer immédiatement notre disponibilité.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-cuivre-600 hover:bg-cuivre-700 text-white font-bold text-sm rounded tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {SITE_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact-devis')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-slate-100 text-ardoise-950 font-bold text-sm rounded"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
