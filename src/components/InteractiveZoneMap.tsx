import { useState } from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { CITIES, CitySeoPage } from '../data/citiesData';

interface InteractiveZoneMapProps {
  onNavigate: (route: string) => void;
  activeCitySlug?: string;
}

export function InteractiveZoneMap({
  onNavigate,
  activeCitySlug = 'herblay-sur-seine',
}: InteractiveZoneMapProps) {
  const [selectedSlug, setSelectedSlug] = useState(activeCitySlug);
  const selectedCity: CitySeoPage = CITIES.find((c) => c.slug === selectedSlug) || CITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 bg-ardoise-950 rounded-lg border border-ardoise-800 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="font-display font-bold text-white text-base">
              Secteur Herblay-sur-Seine &amp; Val-d’Oise (95 / 78)
            </p>
            <p className="text-xs text-slate-400">
              Cliquez sur une commune pour consulter la page locale dédiée
            </p>
          </div>
          <span className="text-xs text-cuivre-400 font-semibold whitespace-nowrap shrink-0 tabular-nums">
            8 communes
          </span>
        </div>

        <div className="relative w-full aspect-[540/380] bg-ardoise-900 rounded-md border border-ardoise-800 overflow-hidden">
          <svg
            viewBox="0 0 540 380"
            className="w-full h-full"
            role="img"
            aria-label="Carte interactive des communes autour d’Herblay-sur-Seine"
          >
            <defs>
              <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                <path
                  d="M 36 0 L 0 0 0 36"
                  fill="none"
                  stroke="rgba(148,163,184,0.08)"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="herblayRadius" cx="255" cy="215" r="245" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D96A2B" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#D96A2B" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#D96A2B" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="540" height="380" fill="url(#grid)" />

            {/* Forêt de Montmorency stylized patch */}
            <path
              d="M 285 20 Q 385 15 470 55 Q 490 95 435 110 Q 360 95 305 70 Z"
              fill="#1E3142"
              stroke="#334B61"
              strokeWidth="1"
            />
            <text
              x="358"
              y="62"
              fill="#7A94AB"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="0.03em"
            >
              Forêt de Montmorency
            </text>

            {/* La Seine stylized curve */}
            <path
              d="M 25 270 Q 100 225 145 250 Q 200 275 255 245 Q 320 265 375 305 Q 450 330 520 295"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.36"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <text x="150" y="292" fill="#7DD3FC" fontSize="10" fontWeight="600" opacity="0.72">
              La Seine
            </text>

            {/* Coverage rings centered on Herblay-sur-Seine */}
            <circle cx="255" cy="215" r="230" fill="url(#herblayRadius)" />
            <circle
              cx="255"
              cy="215"
              r="110"
              fill="none"
              stroke="#E58646"
              strokeOpacity="0.3"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <circle
              cx="255"
              cy="215"
              r="195"
              fill="none"
              stroke="#E58646"
              strokeOpacity="0.18"
              strokeDasharray="4 6"
              strokeWidth="1"
            />

            {/* Connection lines from Herblay-sur-Seine */}
            {CITIES.filter((c) => c.slug !== 'herblay-sur-seine').map((city) => (
              <line
                key={`line-${city.slug}`}
                x1="255"
                y1="215"
                x2={city.mapPos.x}
                y2={city.mapPos.y}
                stroke={selectedSlug === city.slug ? '#E58646' : '#64748B'}
                strokeOpacity={selectedSlug === city.slug ? 0.92 : 0.3}
                strokeWidth={selectedSlug === city.slug ? 2 : 1}
              />
            ))}

            {/* City markers */}
            {CITIES.map((city) => {
              const isSelected = selectedSlug === city.slug;
              const isBase = city.slug === 'herblay-sur-seine';
              const labelOffsetY = isBase ? 24 : city.mapPos.y > 240 ? 22 : -15;
              const shortLabel =
                city.slug === 'conflans-sainte-honorine'
                  ? 'Conflans-Ste-H.'
                  : city.slug === 'montigny-les-cormeilles'
                  ? 'Montigny-lès-C.'
                  : city.slug === 'cormeilles-en-parisis'
                  ? 'Cormeilles-en-P.'
                  : city.slug === 'herblay-sur-seine'
                  ? 'Herblay-sur-Seine'
                  : city.name;
              const boxWidth = shortLabel.length > 15 ? 124 : shortLabel.length > 12 ? 110 : 88;

              return (
                <g
                  key={city.slug}
                  transform={`translate(${city.mapPos.x}, ${city.mapPos.y})`}
                  onClick={() => setSelectedSlug(city.slug)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Sélectionner ${city.name} (${city.postalCode})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSlug(city.slug);
                    }
                  }}
                >
                  {isSelected && (
                    <circle r={isBase ? 18 : 15} fill="#D96A2B" fillOpacity="0.3" />
                  )}
                  <circle
                    r={isBase ? 9 : isSelected ? 8 : 6.5}
                    fill={isSelected ? '#D96A2B' : isBase ? '#E58646' : '#F8FAFC'}
                    stroke={isSelected ? '#FFFFFF' : '#0B1622'}
                    strokeWidth={isSelected ? 2.5 : 2}
                  />
                  <rect
                    x={-boxWidth / 2}
                    y={labelOffsetY - 11}
                    width={boxWidth}
                    height={19}
                    rx="3"
                    fill={isSelected ? '#C2591A' : '#0B1622'}
                    fillOpacity={isSelected ? 1 : 0.9}
                    stroke={isSelected ? '#F4C8A5' : '#28435D'}
                    strokeWidth="0.75"
                  />
                  <text
                    y={labelOffsetY + 2}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={isSelected ? '10' : '9.2'}
                    fontWeight={isSelected || isBase ? '700' : '600'}
                  >
                    {shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>Siège : Herblay-sur-Seine (95220)</span>
          <span>Val-d’Oise (95) · Yvelines (78) · Île-de-France</span>
        </div>
      </div>

      {/* Selected City Panel */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-cuivre-700 mb-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>
              {selectedCity.department} · {selectedCity.postalCode}
            </span>
          </div>

          <h3 className="font-display font-extrabold text-2xl text-ardoise-950 mb-2">
            Couvreur à {selectedCity.name}
          </h3>

          <p className="text-xs font-medium text-slate-500 flex items-center gap-2 mb-4 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{selectedCity.distanceFromBase}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedCity.driveTime}</span>
          </p>

          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            {selectedCity.heroIntro}
          </p>

          <div className="border-t border-slate-200 pt-4 mb-5">
            <p className="text-xs font-semibold text-ardoise-950 mb-2.5">
              Quartiers &amp; secteurs desservis :
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedCity.neighborhoods.join(' · ')}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate(selectedCity.route)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-cuivre-600 hover:bg-cuivre-700 text-white font-bold text-sm rounded transition-colors"
          >
            <span>Voir la page {selectedCity.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 border-t border-slate-100">
            {CITIES.map((city) => (
              <button
                key={city.slug}
                type="button"
                onClick={() => setSelectedSlug(city.slug)}
                className={`text-xs font-semibold transition-colors ${
                  selectedSlug === city.slug
                    ? 'text-cuivre-700 underline underline-offset-4'
                    : 'text-slate-500 hover:text-ardoise-950'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
