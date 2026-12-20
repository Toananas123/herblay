import { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  overlay?: boolean;
}

const NAV_ITEMS = [
  { label: 'Accueil', route: '/' },
  { label: 'Toiture & Charpente', route: '/couverture-toiture' },
  { label: 'Façade & Industriel', route: '/travaux-facade' },
  { label: 'Réalisations', route: '/realisations' },
  { label: 'Villes', route: '/zone-intervention' },
];

export function BrandMark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const isLg = size === 'lg';
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 46 38"
        className={isLg ? 'w-11 h-9 shrink-0' : 'w-9 h-7 sm:w-10 sm:h-8 shrink-0'}
        aria-hidden="true"
      >
        <path
          d="M2 23 L23 5 L44 23"
          fill="none"
          stroke="#D96A2B"
          strokeWidth="3.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M11 23 L23 13 L35 23"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <line x1="23" y1="13" x2="23" y2="23" stroke="#FFFFFF" strokeWidth="1.8" />
        <line x1="6" y1="30" x2="40" y2="30" stroke="#D96A2B" strokeWidth="2.4" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-white uppercase ${
            isLg ? 'text-2xl' : 'text-lg sm:text-xl'
          }`}
        >
          ETS Lefevre
        </span>
        <span
          className={`font-sans font-semibold tracking-[0.12em] text-slate-300 uppercase ${
            isLg ? 'text-[10.5px] mt-1' : 'text-[9px] sm:text-[9.5px] mt-0.5'
          }`}
        >
          Couvreur · Charpentier · 95
        </span>
      </span>
    </span>
  );
}

export function Header({ currentRoute, onNavigate, overlay = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (route: string) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isCityRoute = CITIES.some((c) => c.route === currentRoute);
  const transparentMode = overlay && !scrolled && !mobileOpen;

  return (
    <header
      className={`z-40 w-full transition-colors duration-200 ${
        overlay ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } ${
        transparentMode
          ? 'bg-transparent text-white border-b border-white/15'
          : 'bg-ardoise-950/95 backdrop-blur-sm text-white border-b border-cuivre-600/80 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label={SITE_INFO.brandName}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cuivre-400 rounded"
        >
          <BrandMark size="md" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const active =
              currentRoute === item.route || (item.route === '/zone-intervention' && isCityRoute);
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cuivre-400 rounded ${
                  active ? 'text-white' : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-cuivre-500" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact-devis"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact-devis');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-cuivre-600 hover:bg-cuivre-700 active:bg-cuivre-800 text-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Demander un devis
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cuivre-400"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-ardoise-950 border-t border-ardoise-800 px-4 pt-3 pb-6 animate-reveal">
          <nav className="flex flex-col divide-y divide-ardoise-800" aria-label="Menu mobile">
            {NAV_ITEMS.map((item) => {
              const active =
                currentRoute === item.route || (item.route === '/zone-intervention' && isCityRoute);
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`py-3.5 text-base font-medium flex items-center justify-between ${
                    active ? 'text-cuivre-400' : 'text-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-60" />
                </a>
              );
            })}
            <a
              href="/contact-devis"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact-devis');
              }}
              className="py-3.5 text-base font-medium text-cuivre-400 flex items-center justify-between"
            >
              <span>Demander un devis gratuit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          <div className="mt-5 pt-4 border-t border-ardoise-800">
            <p className="text-xs font-medium text-slate-400 mb-2.5">
              Villes d’intervention (Val-d’Oise / 78)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(city.route);
                  }}
                  className={`text-sm py-2 px-3 rounded-sm bg-ardoise-900 hover:bg-cuivre-600 transition-colors ${
                    currentRoute === city.route ? 'bg-cuivre-600 text-white font-medium' : 'text-slate-200'
                  }`}
                >
                  {city.name}
                </a>
              ))}
            </div>

            <a
              href={SITE_INFO.phoneHref}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-cuivre-600 hover:bg-cuivre-700 text-white font-medium rounded-sm text-base tabular-nums"
            >
              <Phone className="w-4 h-4" />
              Appeler {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
