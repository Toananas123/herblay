import { Home as HomeIcon, ChevronRight, AlertTriangle } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-ardoise-950 text-white border-b-4 border-cuivre-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <span className="text-cuivre-400 font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; confidentialité
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="bg-cuivre-50 border border-cuivre-200 rounded-lg p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-cuivre-700 shrink-0 mt-0.5" />
            <div className="text-sm text-ardoise-900">
              <p className="font-bold mb-1">Points à confirmer avant mise en ligne définitive</p>
              <p>
                Cette page reprend l’entité active enregistrée au registre public (<strong>SIREN 939 997 136</strong>) à la place de l’ancien SIREN affiché sur le site actuel. Le capital social, le numéro de TVA intracommunautaire, le directeur de publication ainsi que le statut de l’adresse secondaire mentionnée à Marines (8 rue Jean-Baptiste Cartry, 95640) devront être confirmés sur la base d’un extrait Kbis/RNE à jour.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-ardoise-950 mb-2">
              1. Identification de l’entreprise
            </h2>
            <p>
              <strong>Dénomination :</strong> {SITE_INFO.legalName} — {SITE_INFO.subtitle}
              <br />
              <strong>Forme juridique :</strong> {SITE_INFO.legalForm}
              <br />
              <strong>Président indiqué :</strong> {SITE_INFO.directorName}
              <br />
              <strong>SIREN :</strong> <span className="tabular-nums">{SITE_INFO.siren}</span> ·{' '}
              <strong>SIRET du siège :</strong> <span className="tabular-nums">{SITE_INFO.siret}</span>
              <br />
              <strong>Création :</strong> {SITE_INFO.createdAt} · <strong>RNE / RCS :</strong> {SITE_INFO.rcs}
              <br />
              <strong>Code APE :</strong> {SITE_INFO.ape}
              <br />
              <strong>Siège social :</strong> {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}, France.
              <br />
              <strong>Téléphone principal :</strong>{' '}
              <a href={SITE_INFO.phoneHref} className="text-cuivre-700 font-semibold tabular-nums">
                {SITE_INFO.phoneDisplay}
              </a>
              <br />
              <strong>E-mail :</strong>{' '}
              <a href={SITE_INFO.emailHref} className="text-cuivre-700 font-semibold">
                {SITE_INFO.email}
              </a>
              <br />
              <strong>Horaires annoncés :</strong> {SITE_INFO.hoursDetail}.
              <br />
              <strong>Capital social / TVA / Directeur de publication :</strong> à compléter d’après extrait Kbis/RNE fourni par l’entreprise.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-ardoise-950 mb-2">
              2. Gestion des demandes de devis et données personnelles (RGPD)
            </h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, téléphone, e-mail facultatif, commune et description du besoin) sont utilisées uniquement pour recontacter le demandeur et établir une proposition commerciale gratuite. Elles ne sont ni revendues ni cédées à des tiers.
            </p>
            <p className="mt-2">
              Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et de suppression de vos données personnelles en écrivant à{' '}
              <a href={SITE_INFO.emailHref} className="text-cuivre-700 font-semibold">
                {SITE_INFO.email}
              </a>{' '}
              ou par téléphone au <span className="tabular-nums font-semibold">{SITE_INFO.phoneDisplay}</span>.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-ardoise-950 mb-2">
              3. Avis clients, assurances et certifications
            </h2>
            <p>
              La note Google locale ({SITE_INFO.ratingValue}/5 sur {SITE_INFO.reviewCount} avis) et les notes d’annuaires (Autour-de-moi / AB-Couverture : {SITE_INFO.annuaireRatingValue}/5 sur {SITE_INFO.annuaireReviewRange}) proviennent de sources distinctes et ne sont pas cumulées. Aucune certification Qualibat ou RGE n’est revendiquée en l’absence de justificatif vérifié. L’attestation nominative de garantie décennale doit être confirmée auprès du dirigeant.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-ardoise-950 mb-2">
              4. Propriété intellectuelle &amp; visuels
            </h2>
            <p>
              Cette maquette de refonte présente des visuels d’illustration de prestations. Avant toute publication officielle sur <strong>{SITE_INFO.website}</strong>, les photographies de chantiers réels, le logo et les textes définitifs devront être validés par {SITE_INFO.legalName}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
