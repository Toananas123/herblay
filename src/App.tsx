import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CertificationsStrip } from './components/CertificationsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { CitySeoPageView } from './pages/CitySeoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { getCityByRoute } from './data/citiesData';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const cityPage = getCityByRoute(route);

    if (cityPage) {
      applyPageSeo({
        title: cityPage.seoTitle,
        description: cityPage.metaDescription,
        route: cityPage.route,
        city: cityPage,
        breadcrumbs: [
          { name: 'Accueil', route: '/' },
          { name: 'Zone d’intervention', route: '/zone-intervention' },
          { name: `Couvreur ${cityPage.name}`, route: cityPage.route },
        ],
        faqs: cityPage.faqs,
      });
      return;
    }

    switch (route) {
      case '/couverture-toiture':
        applyPageSeo({
          title: 'Couverture, Zinguerie, Charpente & Isolation (95) | ETS LEFEVRE',
          description:
            'Couverture, zinguerie, gouttières, habillage de cheminée, charpente et isolation thermique de toiture à Herblay-sur-Seine (95220). Devis gratuit : 01 85 53 77 84.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Toiture, zinguerie & charpente', route: '/couverture-toiture' },
          ],
        });
        break;
      case '/travaux-facade':
        applyPageSeo({
          title: 'Ravalement & Toiture Industrielle (95) | ETS LEFEVRE',
          description:
            'Ravalement de façade, fissures, enduit/crépi, peinture extérieure et entretien de toiture industrielle à Herblay-sur-Seine et dans le Val-d’Oise.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Façade & toiture industrielle', route: '/travaux-facade' },
          ],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Réalisations Toiture, Charpente & Façade (95) | ETS LEFEVRE',
          description:
            'Exemples d’interventions en couverture, zinguerie, charpente, isolation, ravalement de façade et toiture industrielle autour d’Herblay-sur-Seine.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Réalisations', route: '/realisations' },
          ],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: 'Zone d’Intervention Val-d’Oise (95 / 78) | ETS LEFEVRE',
          description:
            'ETS LEFEVRE intervient à Herblay-sur-Seine, Cormeilles-en-Parisis, Pierrelaye, Beauchamp, Montigny-lès-Cormeilles, Conflans-Sainte-Honorine, Taverny et Franconville.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Zone d’intervention', route: '/zone-intervention' },
          ],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis Gratuit | ETS LEFEVRE Herblay-sur-Seine',
          description:
            'Demandez votre devis gratuit en couverture, zinguerie, charpente, isolation, façade ou toiture industrielle. Tél. : 01 85 53 77 84 · Lun–Sam 08h00–20h00.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Contact & Devis', route: '/contact-devis' },
          ],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales | ETS LEFEVRE (95220)',
          description:
            'Mentions légales et confidentialité d’ETS LEFEVRE (SASU, SIREN 939 997 136), 4 rue Alfred de Musset, 95220 Herblay-sur-Seine.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Mentions légales', route: '/mentions-legales' },
          ],
        });
        break;
      default:
        applyPageSeo({
          title: 'ETS LEFEVRE – Artisan Couvreur, Charpentier & Zingueur à Herblay (95)',
          description:
            'ETS LEFEVRE à Herblay-sur-Seine (95220) : couverture, zinguerie, charpente, isolation, ravalement de façade et toiture industrielle. Google 4,8/5 (51 avis). Devis : 01 85 53 77 84.',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    const cityPage = getCityByRoute(route);
    if (cityPage) {
      return <CitySeoPageView city={cityPage} onNavigate={navigate} />;
    }

    switch (route) {
      case '/couverture-toiture':
        return <ServicesPage mode="couverture" onNavigate={navigate} />;
      case '/travaux-facade':
        return <ServicesPage mode="facade" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-ardoise-950">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CertificationsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
