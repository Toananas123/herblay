import { Home as HomeIcon, ChevronRight, Phone, Mail, MapPin, Clock, Star, Check } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  onNavigate: (route: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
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
            <span className="text-cuivre-400 font-semibold">Contact &amp; Devis gratuit</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Demandez votre devis gratuit auprès d’{SITE_INFO.brandName}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Échangez avec votre artisan couvreur, charpentier et zingueur à Herblay-sur-Seine (95220). Déplacement annoncé sous 48 h selon disponibilité.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-cuivre-700 text-white rounded-lg p-6 sm:p-8">
              <p className="text-xs font-bold text-cuivre-100 mb-2">Contact téléphonique direct</p>
              <h2 className="font-display font-extrabold text-2xl mb-3">
                Besoin d’un devis ou d’une inspection sous 48 h ?
              </h2>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 font-display font-black text-3xl sm:text-4xl text-white hover:text-cuivre-100 transition-colors tabular-nums mb-3"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-ardoise-950 rounded-md shrink-0">
                  <Phone className="w-5 h-5 text-cuivre-400" />
                </span>
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-cuivre-100 tabular-nums">{SITE_INFO.hoursDetail}</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-ardoise-950">
                Coordonnées de l’entreprise
              </h3>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-cuivre-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-ardoise-950">
                    {SITE_INFO.legalName} · SASU
                  </p>
                  <p className="text-slate-600">
                    {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    SIREN : {SITE_INFO.siren} · SIRET : {SITE_INFO.siret}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Mail className="w-5 h-5 text-cuivre-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-ardoise-950">E-mail principal</p>
                  <a
                    href={SITE_INFO.emailHref}
                    className="text-cuivre-700 hover:underline font-medium break-all"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-5 h-5 text-cuivre-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-ardoise-950">Horaires d’ouverture</p>
                  <p className="text-slate-600 tabular-nums">{SITE_INFO.hoursDetail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-ardoise-950 tabular-nums">
                    Google : {SITE_INFO.ratingValue}/5 sur {SITE_INFO.reviewCount} avis
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    Autour-de-moi / AB-Couverture : {SITE_INFO.annuaireRatingValue}/5 ({SITE_INFO.annuaireReviewRange}, source distincte)
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cuivre-600 shrink-0" />
                  Devis gratuit sur demande
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cuivre-600 shrink-0" />
                  Déplacement annoncé sous 48 h
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cuivre-600 shrink-0" />
                  Attestation décennale à confirmer sur demande
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="font-display font-bold text-base text-ardoise-950 mb-3">
                Communes d’intervention principale
              </h3>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((city) => (
                  <a
                    key={city.slug}
                    href={city.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(city.route);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold bg-slate-100 hover:bg-cuivre-50 hover:text-cuivre-700 text-slate-700 rounded transition-colors"
                  >
                    {city.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm
              title="Formulaire de demande de devis"
              subtitle="Décrivez votre projet de couverture, zinguerie, charpente, isolation, façade ou toiture industrielle."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
