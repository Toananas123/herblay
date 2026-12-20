import { Phone, Mail, MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { BrandMark } from './Header';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-ardoise-950 text-slate-300 border-t-4 border-cuivre-600 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Brand & NAP */}
          <div>
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              aria-label={SITE_INFO.brandName}
              className="inline-block mb-5"
            >
              <BrandMark size="lg" />
            </a>
            <p className="text-sm leading-relaxed text-slate-400 mb-5">
              {SITE_INFO.slogan}
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white font-bold text-base hover:text-cuivre-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-cuivre-500 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-cuivre-500 shrink-0" />
                {SITE_INFO.email}
              </a>
              <p className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-cuivre-500 shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-cuivre-500 shrink-0 mt-0.5" />
                <span className="tabular-nums">{SITE_INFO.hoursDetail}</span>
              </p>
              <div className="pt-1.5 space-y-1 text-xs tabular-nums">
                <p className="flex items-center gap-1.5 text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 shrink-0" />
                  Google : {SITE_INFO.ratingValue}/5 ({SITE_INFO.reviewCount} avis)
                </p>
                <p className="text-slate-400 pl-5">
                  Annuaires : {SITE_INFO.annuaireRatingValue}/5 ({SITE_INFO.annuaireReviewRange}, source distincte)
                </p>
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Nos prestations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Couverture et toiture
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Zinguerie, gouttières &amp; chéneaux
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Charpente &amp; traitement du bois
                </a>
              </li>
              <li>
                <a href="/couverture-toiture" onClick={(e) => linkClick(e, '/couverture-toiture')} className="hover:text-white transition-colors">
                  Isolation thermique de toiture
                </a>
              </li>
              <li className="pt-2 border-t border-ardoise-800">
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Ravalement de façade
                </a>
              </li>
              <li>
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Enduit, crépi &amp; peinture extérieure
                </a>
              </li>
              <li>
                <a href="/travaux-facade" onClick={(e) => linkClick(e, '/travaux-facade')} className="hover:text-white transition-colors">
                  Entretien de toiture industrielle
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SEO Cities Mesh */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Communes desservies
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.route}
                    onClick={(e) => linkClick(e, city.route)}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cuivre-400 transition-colors"
                  >
                    <span>Couvreur {city.name}</span>
                    <span className="text-slate-500 text-xs tabular-nums">({city.postalCode})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation & CTA */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Devis gratuit &amp; rapide
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Déplacement annoncé sous 48 h selon disponibilité à Herblay-sur-Seine, dans le Val-d’Oise (95) et les secteurs voisins.
            </p>
            <div className="space-y-2.5">
              <a
                href="/contact-devis"
                onClick={(e) => linkClick(e, '/contact-devis')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-cuivre-600 hover:bg-cuivre-700 text-white text-sm font-bold rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-ardoise-800 hover:bg-ardoise-700 text-white text-sm font-semibold rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-cuivre-400" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-slate-400">
              <li>
                <a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">
                  Galerie de réalisations
                </a>
              </li>
              <li>
                <a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">
                  Carte de la zone d’intervention
                </a>
              </li>
              <li>
                <a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">
                  Mentions légales &amp; confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ardoise-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE_INFO.legalName} (SASU) — SIREN {SITE_INFO.siren} · {SITE_INFO.city} ({SITE_INFO.postalCode}).
          </p>
          <p>{SITE_INFO.addressNote}</p>
        </div>
      </div>
    </footer>
  );
}
