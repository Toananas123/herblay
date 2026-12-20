import { ShieldCheck, Clock, Hammer } from 'lucide-react';

export function CertificationsStrip() {
  return (
    <section
      aria-label="Engagements et garanties"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {/* 1. Artisan couvreur charpentier zingueur */}
          <div className="flex items-center justify-center md:justify-start gap-4 py-5 md:py-2 md:pr-8">
            <span className="w-14 h-14 rounded-sm bg-ardoise-900 text-cuivre-400 flex items-center justify-center shrink-0">
              <Hammer className="w-7 h-7" />
            </span>
            <div>
              <p className="font-bold text-lg text-ardoise-950 leading-snug">
                Couvreur · Charpentier · Zingueur
              </p>
              <p className="text-sm text-slate-600 mt-0.5">
                Particuliers &amp; toitures industrielles
              </p>
            </div>
          </div>

          {/* 2. Garantie décennale (attestation sur demande, sans logo Qualibat/RGE non vérifié) */}
          <div className="flex items-center justify-center gap-4 py-5 md:py-2 md:px-8">
            <span className="w-14 h-14 rounded-sm bg-cuivre-50 border border-cuivre-200 text-cuivre-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </span>
            <div>
              <p className="font-bold text-lg text-ardoise-950 leading-snug">
                Garantie décennale
              </p>
              <p className="text-sm text-slate-600 mt-0.5">
                Attestation à jour communiquée sur demande
              </p>
            </div>
          </div>

          {/* 3. Déplacement annoncé sous 48 h */}
          <div className="flex items-center justify-center md:justify-end gap-4 py-5 md:py-2 md:pl-8">
            <span className="w-14 h-14 rounded-sm bg-ardoise-900 text-white flex items-center justify-center shrink-0">
              <Clock className="w-7 h-7 text-cuivre-400" />
            </span>
            <div>
              <p className="font-bold text-lg text-ardoise-950 leading-snug">
                Déplacement sous 48 h
              </p>
              <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                Devis gratuit · Lun–Sam 08h00–20h00
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
