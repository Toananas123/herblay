import { Phone, Check, ArrowRight, Home as HomeIcon, ChevronRight } from 'lucide-react';
import { ROOFING_SERVICES, FACADE_SERVICES, SITE_INFO, IMAGES } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion, FaqEntry } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface ServicesPageProps {
  mode: 'couverture' | 'facade';
  onNavigate: (route: string) => void;
}

const ROOFING_FAQS: FaqEntry[] = [
  {
    question: 'Quels travaux regroupe votre activité de zinguerie ?',
    answer:
      'ETS LEFEVRE assure la pose et la réparation des gouttières, chéneaux, descentes d’eaux pluviales, habillages et abergements de cheminée ainsi que le contrôle d’étanchéité des points sensibles.',
  },
  {
    question: 'Intervenez-vous pour le diagnostic et le traitement de charpente ?',
    answer:
      'Oui : diagnostic, entretien, traitement préventif ou curatif du bois et rénovation de charpente, avec étude d’ouverture (fenêtre de toit ou lucarne) selon le bâti.',
  },
  {
    question: 'Proposez-vous l’isolation thermique liée à la toiture ?',
    answer:
      'Oui, nous étudions les solutions d’isolation thermique adaptées à votre charpente et à la configuration de votre habitation afin d’améliorer le confort été comme hiver.',
  },
  {
    question: 'Quel est le délai de déplacement annoncé ?',
    answer:
      'Le site annonce un déplacement sous 48 heures (à confirmer selon l’urgence et la disponibilité réelle). Appelez le 01 85 53 77 84.',
  },
];

const FACADE_FAQS: FaqEntry[] = [
  {
    question: 'Quels types de désordres traitez-vous en ravalement de façade ?',
    answer:
      'Nous intervenons sur la réparation de fissures ou infiltrations, la préparation des supports, l’application d’enduit/crépi et la peinture extérieure.',
  },
  {
    question: 'Intervenez-vous sur les toitures industrielles dans le 95 ?',
    answer:
      'Oui, ETS LEFEVRE propose l’entretien de toitures industrielles (bac acier, évacuations, lanterneaux) en tenant compte des matériaux et de l’environnement du bâtiment.',
  },
  {
    question: 'Peut-on associer travaux de zinguerie et ravalement ?',
    answer:
      'Oui, vérifier les gouttières et chéneaux avant ou pendant le ravalement permet de prévenir les coulures et d’assurer une protection globale de la maison.',
  },
];

export function ServicesPage({ mode, onNavigate }: ServicesPageProps) {
  const isRoofing = mode === 'couverture';
  const services = isRoofing ? ROOFING_SERVICES : FACADE_SERVICES;
  const faqs = isRoofing ? ROOFING_FAQS : FACADE_FAQS;
  const heroImage = isRoofing ? IMAGES.zinguerie : IMAGES.industrielle;
  const heroTitle = isRoofing
    ? 'Couverture, zinguerie, charpente et isolation dans le Val-d’Oise (95)'
    : 'Ravalement de façade et entretien de toiture industrielle (95)';
  const heroSubtitle = isRoofing
    ? 'Entretien, nettoyage, rénovation de toiture, gouttières et habillage de cheminée, diagnostic et traitement de charpente, isolation thermique sous rampant.'
    : 'Réparation de fissures ou infiltrations, enduit/crépi, peinture extérieure et entretien de couvertures industrielles adapté aux matériaux du bâtiment.';

  return (
    <div>
      <section className="bg-ardoise-950 text-white border-b-4 border-cuivre-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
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
              <span className="text-cuivre-400 font-semibold">
                {isRoofing ? 'Toiture, zinguerie & charpente' : 'Façade & toiture industrielle'}
              </span>
            </nav>

            <h1 className="font-display font-black text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">
              {heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-7">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#devis-page"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-cuivre-600 hover:bg-cuivre-700 text-white font-bold text-sm rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-100 text-ardoise-950 font-bold text-sm rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-cuivre-600" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-ardoise-800">
              <SafeImage src={heroImage} alt={heroTitle} loading="eager" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-slate-100 border-b border-slate-200 sticky top-20 sm:top-24 z-20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-6 overflow-x-auto py-3">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-bold text-slate-700 hover:text-cuivre-700 whitespace-nowrap shrink-0 transition-colors"
            >
              {s.index}. {s.shortTitle}
            </a>
          ))}
        </div>
      </div>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-slate-200 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-sm font-bold text-cuivre-700 mb-2 tabular-nums">
                    Prestation {service.index} · {isRoofing ? 'Toiture, zinguerie & charpente' : 'Façade & industriel'}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ardoise-950 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-base text-slate-700 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-cuivre-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-slate-50 border border-slate-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-slate-600">
                      <p>
                        <strong className="text-ardoise-950">Idéal pour :</strong> {service.idealFor}
                      </p>
                      <p className="mt-1">
                        <strong className="text-ardoise-950">Délai / étude :</strong> {service.estimatedDelay}
                      </p>
                    </div>
                    <a
                      href="#devis-page"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-cuivre-600 hover:bg-cuivre-700 text-white text-xs sm:text-sm font-bold rounded whitespace-nowrap shrink-0 transition-colors"
                    >
                      Devis gratuit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-12 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display font-extrabold text-2xl text-ardoise-950 mb-2">
              {isRoofing
                ? 'Découvrez aussi le ravalement et la toiture industrielle'
                : 'Découvrez aussi la couverture, zinguerie, charpente et isolation'}
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              {SITE_INFO.brandName} coordonne vos travaux extérieurs avec un interlocuteur unique à Herblay-sur-Seine.
            </p>
            <button
              type="button"
              onClick={() => onNavigate(isRoofing ? '/travaux-facade' : '/couverture-toiture')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ardoise-900 hover:bg-cuivre-600 text-white text-sm font-bold rounded transition-colors"
            >
              <span>
                {isRoofing ? 'Voir façade & toiture industrielle' : 'Voir toiture, zinguerie & charpente'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold text-slate-700 mb-3">
              Communes principales desservies :
            </p>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(city.route);
                  }}
                  className="px-3 py-1.5 bg-white border border-slate-300 hover:border-cuivre-600 hover:text-cuivre-700 text-xs font-semibold text-slate-800 rounded transition-colors"
                >
                  {city.name} ({city.postalCode})
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-3xl text-ardoise-950 mb-8">
            Questions fréquentes sur {isRoofing ? 'la toiture, la zinguerie et la charpente' : 'la façade et la toiture industrielle'}
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section id="devis-page" className="py-16 bg-ardoise-900 text-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-black text-3xl sm:text-4xl mb-3">
              Obtenez un devis gratuit {isRoofing ? 'toiture & charpente' : 'façade & industriel'}
            </h2>
            <p className="text-slate-200 text-base">
              Appelez le{' '}
              <a href={SITE_INFO.phoneHref} className="font-bold underline tabular-nums text-cuivre-400">
                {SITE_INFO.phoneDisplay}
              </a>{' '}
              ou envoyez votre demande ci-dessous.
            </p>
          </div>
          <div className="text-ardoise-950">
            <QuoteForm
              defaultService={services[0].title}
              title={`Devis ${isRoofing ? 'couverture, zinguerie & charpente' : 'façade & toiture industrielle'}`}
              subtitle="Herblay-sur-Seine (95220), Val-d’Oise et communes voisines."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
