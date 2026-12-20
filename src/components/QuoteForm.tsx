import { useState, useEffect } from 'react';
import { CheckCircle2, Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { SITE_INFO, ROOFING_SERVICES, FACADE_SERVICES } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface QuoteFormProps {
  defaultCity?: string;
  defaultService?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
}

interface StoredQuote {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  clientType: 'particulier' | 'professionnel';
  message: string;
  submittedAt: string;
}

const SERVICE_OPTIONS = [
  ...ROOFING_SERVICES.map((s) => s.title),
  ...FACADE_SERVICES.map((s) => s.title),
  'Projet combiné Toiture + Façade',
];

export function QuoteForm({
  defaultCity = 'Herblay-sur-Seine',
  defaultService = 'Couverture et toiture',
  compact = false,
  title = 'Demander un devis gratuit',
  subtitle = 'Déplacement annoncé sous 48 h selon disponibilité · Sans engagement.',
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [service, setService] = useState(defaultService);
  const [clientType, setClientType] = useState<'particulier' | 'professionnel'>('particulier');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<StoredQuote | null>(null);

  useEffect(() => {
    setCity(defaultCity);
  }, [defaultCity]);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = 'Veuillez indiquer votre nom.';
    }
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!/^(\+33|0)[1-9]\d{8}$/.test(cleanPhone)) {
      next.phone = 'Indiquez un numéro français valide (ex. 06 12 34 56 78).';
    }
    if (email.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Adresse e-mail invalide.';
    }
    if (!city.trim()) {
      next.city = 'Sélectionnez votre commune.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const entry: StoredQuote = {
      id: `EL-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      service,
      clientType,
      message: message.trim(),
      submittedAt: new Date().toLocaleString('fr-FR'),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('lefevre_quotes') || '[]') as StoredQuote[];
      localStorage.setItem('lefevre_quotes', JSON.stringify([entry, ...existing.slice(0, 19)]));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(entry);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-3.5 mb-5">
          <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-ardoise-950">
              Demande enregistrée
            </h3>
            <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
              Référence {submitted.id} · {submitted.submittedAt}
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-md p-4 text-sm text-slate-700 space-y-1.5 mb-6">
          <p>
            <strong className="text-ardoise-950">Nom :</strong> {submitted.name} ({submitted.clientType})
          </p>
          <p>
            <strong className="text-ardoise-950">Téléphone :</strong>{' '}
            <span className="tabular-nums">{submitted.phone}</span>
          </p>
          <p>
            <strong className="text-ardoise-950">Commune :</strong> {submitted.city}
          </p>
          <p>
            <strong className="text-ardoise-950">Prestation :</strong> {submitted.service}
          </p>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Pour une urgence ou un échange immédiat, appelez directement {SITE_INFO.brandName} :
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={SITE_INFO.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-cuivre-600 hover:bg-cuivre-700 text-white font-bold rounded text-sm transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" />
            Appeler {SITE_INFO.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setName('');
              setPhone('');
              setEmail('');
              setMessage('');
              setErrors({});
            }}
            className="px-4 py-3 border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold rounded text-sm transition-colors"
          >
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-slate-200 rounded-lg shadow-sm ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-5">
        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-ardoise-950">
          {title}
        </h3>
        <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-md mb-4">
        <button
          type="button"
          onClick={() => setClientType('particulier')}
          className={`py-2 text-xs sm:text-sm font-semibold rounded transition-colors ${
            clientType === 'particulier'
              ? 'bg-white text-ardoise-950 shadow-sm'
              : 'text-slate-600 hover:text-ardoise-950'
          }`}
        >
          Particulier
        </button>
        <button
          type="button"
          onClick={() => setClientType('professionnel')}
          className={`py-2 text-xs sm:text-sm font-semibold rounded transition-colors ${
            clientType === 'professionnel'
              ? 'bg-white text-ardoise-950 shadow-sm'
              : 'text-slate-600 hover:text-ardoise-950'
          }`}
        >
          Professionnel / Industriel
        </button>
      </div>

      <div className="space-y-3.5">
        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-3.5`}>
          <div>
            <label htmlFor={`qf-name-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-slate-700 mb-1">
              Nom et prénom *
            </label>
            <input
              id={`qf-name-${compact ? 'c' : 'f'}`}
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              placeholder="Ex. Marc Dupont"
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-ardoise-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cuivre-600 focus:border-cuivre-600 ${
                errors.name ? 'border-cuivre-600' : 'border-slate-300'
              }`}
            />
            {errors.name && <p className="text-xs text-cuivre-700 mt-1 font-medium">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor={`qf-phone-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-slate-700 mb-1">
              Téléphone *
            </label>
            <input
              id={`qf-phone-${compact ? 'c' : 'f'}`}
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
              }}
              placeholder="06 00 00 00 00"
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-ardoise-950 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-cuivre-600 focus:border-cuivre-600 ${
                errors.phone ? 'border-cuivre-600' : 'border-slate-300'
              }`}
            />
            {errors.phone && <p className="text-xs text-cuivre-700 mt-1 font-medium">{errors.phone}</p>}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-3.5`}>
          <div>
            <label htmlFor={`qf-city-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-slate-700 mb-1">
              Commune du chantier *
            </label>
            <select
              id={`qf-city-${compact ? 'c' : 'f'}`}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-ardoise-950 focus:outline-none focus:ring-2 focus:ring-cuivre-600 focus:border-cuivre-600"
            >
              {CITIES.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name} ({c.postalCode})
                </option>
              ))}
              <option value="Pontoise (95)">Pontoise (95)</option>
              <option value="Marines (95)">Marines (95)</option>
              <option value="Autre commune (Île-de-France)">Autre commune (Île-de-France)</option>
            </select>
          </div>

          <div>
            <label htmlFor={`qf-service-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-slate-700 mb-1">
              Type de travaux *
            </label>
            <select
              id={`qf-service-${compact ? 'c' : 'f'}`}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-ardoise-950 focus:outline-none focus:ring-2 focus:ring-cuivre-600 focus:border-cuivre-600"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!compact && (
          <div>
            <label htmlFor="qf-email-f" className="block text-xs font-semibold text-slate-700 mb-1">
              E-mail (optionnel)
            </label>
            <input
              id="qf-email-f"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="vous@exemple.fr"
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-ardoise-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cuivre-600 focus:border-cuivre-600 ${
                errors.email ? 'border-cuivre-600' : 'border-slate-300'
              }`}
            />
            {errors.email && <p className="text-xs text-cuivre-700 mt-1 font-medium">{errors.email}</p>}
          </div>
        )}

        <div>
          <label htmlFor={`qf-msg-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-slate-700 mb-1">
            Décrivez brièvement votre besoin
          </label>
          <textarea
            id={`qf-msg-${compact ? 'c' : 'f'}`}
            rows={compact ? 2 : 4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Couverture, zinguerie, charpente, isolation, façade ou toiture industrielle..."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-ardoise-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cuivre-600 focus:border-cuivre-600 resize-y"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-cuivre-600 hover:bg-cuivre-700 active:bg-cuivre-800 text-white font-bold text-sm sm:text-base rounded-md transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cuivre-700 focus-visible:ring-offset-2"
        >
          <span>Demander mon devis gratuit</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-between gap-3 pt-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-slate-600 shrink-0" />
            Sans engagement
          </span>
          <a
            href={SITE_INFO.phoneHref}
            className="font-bold text-cuivre-700 hover:text-cuivre-800 tabular-nums"
          >
            Ou appeler : {SITE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </form>
  );
}
