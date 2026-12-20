import { Phone, ArrowRight, Star, MapPin } from 'lucide-react';
import {
  SITE_INFO,
  IMAGES,
  ROOFING_SERVICES,
  FACADE_SERVICES,
  PROJECTS,
  REPUTATION_THEMES,
  PROCESS_STEPS,
  HOME_FAQS,
  OTHER_COMMUNES,
} from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToDevis = () => {
    const el = document.getElementById('devis-rapide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO FULL-BLEED */}
      <section className="relative bg-ardoise-950 text-white overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
        <SafeImage
          src={IMAGES.heroRoof}
          alt="Maison rénovée à Herblay-sur-Seine avec couverture ardoise, zinguerie cuivre et façade blanche"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1622]/90 via-[#0B1622]/66 to-[#0B1622]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B1622]/70 via-transparent to-[#0B1622]/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cuivre-400 tracking-wide mb-4">
              Herblay-sur-Seine (95220) · Val-d’Oise &amp; Île-de-France
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Artisan couvreur, charpentier et zingueur à Herblay-sur-Seine.
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl mb-5 font-normal">
              Travaux de toiture, zinguerie, charpente, isolation thermique, ravalement de façade et entretien de toiture industrielle. Devis gratuit et accompagnement de proximité.
            </p>

            <p className="text-sm text-amber-300 font-medium inline-flex items-center gap-1.5 mb-8 tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
              <span>
                Google : {SITE_INFO.ratingValue}/5 ({SITE_INFO.reviewCount} avis) · Déplacement annoncé sous 48 h
              </span>
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToDevis}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-cuivre-600 hover:bg-cuivre-700 active:bg-cuivre-800 text-white font-semibold text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <span>Demander un devis gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-slate-100 text-ardoise-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-5 h-5 text-cuivre-600" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS PÔLES DE MÉTIERS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ardoise-950 tracking-tight leading-tight">
              Toiture, charpente, isolation et façade
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Une expertise complète sur l’enveloppe du bâtiment, pour les particuliers comme pour les toitures industrielles dans le Val-d’Oise (95) et les secteurs voisins.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Toiture, Zinguerie, Charpente & Isolation */}
            <article className="flex flex-col border-b border-slate-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 mb-6 rounded-sm">
                <SafeImage
                  src={IMAGES.tileRoof}
                  alt="Toiture en tuiles plates terre cuite, faîtage ardoise et noue cuivre"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-ardoise-950 mb-3">
                Couverture, zinguerie, charpente &amp; isolation
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                Entretien, réparation, rénovation de toiture, gouttières et habillages de cheminée, traitement de charpente bois et isolation thermique sous rampant.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-ardoise-900 border-t border-slate-200 pt-5 mb-7">
                {ROOFING_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-slate-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/couverture-toiture')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-cuivre-600 hover:bg-cuivre-700 text-white font-semibold text-sm rounded-sm transition-colors"
              >
                <span>Découvrir nos prestations toiture</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            {/* Ravalement de façade & Toiture industrielle */}
            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 mb-6 rounded-sm">
                <SafeImage
                  src={IMAGES.facade}
                  alt="Façade rénovée en enduit clair crème et boiseries gris ardoise"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-ardoise-950 mb-3">
                Ravalement de façade &amp; toiture industrielle
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                Réparation de fissures ou infiltrations, enduit/crépi, peinture extérieure et entretien préventif de toitures industrielles selon les matériaux du site.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-ardoise-900 border-t border-slate-200 pt-5 mb-7">
                {FACADE_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-slate-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/travaux-facade')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-ardoise-900 hover:bg-cuivre-600 text-white font-semibold text-sm rounded-sm transition-colors"
              >
                <span>Voir façade &amp; toiture industrielle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 3. BANDEAU D'APPEL CUIVRE */}
      <section className="bg-cuivre-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Devis gratuit · Déplacement annoncé sous 48 h
            </h2>
            <p className="text-cuivre-100 text-sm sm:text-base tabular-nums">
              {SITE_INFO.hoursDetail} · {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
            </p>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-slate-100 text-ardoise-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            <Phone className="w-5 h-5 text-cuivre-600" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* 4. RÉALISATIONS */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ardoise-950 tracking-tight">
                Exemples d’interventions couvertes
              </h2>
              <p className="text-base text-slate-600 mt-2">
                Couverture ardoise et tuiles plates, zinguerie et abergements zinc, charpente bois, isolation thermique, ravalement et toiture industrielle.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cuivre-700 hover:text-cuivre-800 whitespace-nowrap shrink-0"
            >
              <span>Toutes les réalisations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {PROJECTS.slice(0, 6).map((project) => (
              <article key={project.id} className="group flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-slate-200 mb-4 rounded-sm">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-xs font-medium text-slate-500 mb-1.5">
                  <span className="text-cuivre-700 font-semibold">{project.categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/couvreur-${project.citySlug}`)}
                    className="hover:text-cuivre-700 hover:underline transition-colors"
                  >
                    {project.city}
                  </button>
                </p>
                <h3 className="font-display font-bold text-xl text-ardoise-950 leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs text-slate-500">
            * Visuels d’illustration de prestations : les photographies avant/après de chantiers réels sont à intégrer après validation et autorisation du dirigeant.
          </p>
        </div>
      </section>

      {/* 5. DÉROULEMENT & RÉPUTATION */}
      <section className="py-16 sm:py-24 bg-ardoise-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Déroulement */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
              Comment se déroule votre projet
            </h2>
            <ol className="divide-y divide-ardoise-800 border-t border-b border-ardoise-800">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-cuivre-400 tabular-nums shrink-0 w-8">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Réputation locale (sans faux témoignages inventés) */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                Réputation &amp; retours clients
              </h2>
              <p className="text-sm text-amber-400 font-medium inline-flex items-center gap-1.5 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400" />
                {SITE_INFO.ratingValue}/5 sur {SITE_INFO.reviewCount} avis Google
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {REPUTATION_THEMES.map((item) => (
                <article
                  key={item.title}
                  className="bg-ardoise-900 border border-ardoise-800 p-6 flex flex-col justify-between rounded-sm"
                >
                  <div>
                    <h3 className="font-display font-bold text-lg text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed mb-4">{item.detail}</p>
                  </div>
                  <p className="text-xs text-slate-400 pt-3 border-t border-ardoise-800">
                    {item.source}
                  </p>
                </article>
              ))}

              {/* Bloc sources distinctes */}
              <div className="bg-ardoise-900/70 border border-ardoise-800 p-6 flex flex-col justify-between rounded-sm">
                <div>
                  <p className="text-xs font-semibold text-cuivre-400 uppercase tracking-wider mb-3">
                    Sources publiques distinctes
                  </p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-ardoise-800">
                      <span className="text-slate-300">Fiche Google locale</span>
                      <span className="font-bold text-white tabular-nums">
                        {SITE_INFO.ratingValue}/5 · {SITE_INFO.reviewCount} avis
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-ardoise-800">
                      <span className="text-slate-300">Autour-de-moi / AB-Couverture</span>
                      <span className="font-semibold text-slate-200 tabular-nums">
                        {SITE_INFO.annuaireRatingValue}/5 · {SITE_INFO.annuaireReviewRange}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-slate-300">Silver Plus</span>
                      <span className="text-xs text-slate-400">Fiche partenaire active</span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 pt-3 mt-4 border-t border-ardoise-800">
                  Avis individuels récents Google à sélectionner avec le dirigeant avant intégration définitive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ZONE D'INTERVENTION */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ardoise-950 tracking-tight">
              Zone d’intervention autour d’Herblay-sur-Seine
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Le site actuel annonce une couverture sur toute l’Île-de-France. Retrouvez ci-dessous les 8 communes prioritaires du Val-d’Oise (95) et des Yvelines (78).
            </p>
          </div>

          <InteractiveZoneMap onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(city.route);
                }}
                className="group p-5 border-r border-b border-slate-200 hover:bg-cuivre-50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 tabular-nums mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cuivre-600 shrink-0" />
                    {city.postalCode} · {city.driveTime}
                  </p>
                  <h3 className="font-display font-bold text-lg text-ardoise-950 group-hover:text-cuivre-700 transition-colors">
                    Couvreur {city.name}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cuivre-700">
                  Consulter la page
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <strong className="text-ardoise-950">Autres communes citées :</strong>{' '}
            {OTHER_COMMUNES.map((c) => `${c.name} (${c.dept})`).join(' · ')} — Île-de-France sur confirmation.
          </p>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ardoise-950 tracking-tight mb-8">
            Questions fréquentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 8. CONTACT & DEVIS */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-ardoise-900 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un projet de toiture, zinguerie, charpente ou façade ?
            </h2>
            <p className="text-base text-slate-200 leading-relaxed mb-8">
              Contactez {SITE_INFO.brandName} pour convenir d’une visite technique et recevoir votre devis gratuit à Herblay-sur-Seine ou dans les communes voisines.
            </p>

            <div className="space-y-2.5 border-t border-ardoise-700 pt-6">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-white font-display font-bold text-3xl sm:text-4xl hover:text-cuivre-400 transition-colors tabular-nums"
              >
                <Phone className="w-7 h-7 text-cuivre-400 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-slate-200">{SITE_INFO.email}</p>
              <p className="text-sm text-slate-300 tabular-nums">{SITE_INFO.hoursDetail}</p>
              <p className="text-sm text-slate-300">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 text-ardoise-950">
            <QuoteForm
              title="Recevoir mon devis gratuit"
              subtitle="Réponse rapide · Déplacement annoncé sous 48 h selon disponibilité."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
