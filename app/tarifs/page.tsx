// app/tarifs/page.tsx
import type { Metadata } from "next";
import {
  TARIFS_DATE,
  HEURE_SUPPLEMENTAIRE,
  UNITAIRES_THEORIE,
  UNITAIRES_PRATIQUE,
  FORFAIT_CODE,
  FORFAIT_MANUELLE_20H,
  FORFAIT_AUTO_13H,
  OPTION_SUPERVISEE,
  OPTION_ACCOMPAGNEE,
  PASSERELLE,
  COMBINE_MANUELLE_20H,
  COMBINE_AUTO_13H,
  formatPrix,
} from "@/lib/tarifs";

export const metadata: Metadata = {
  title: "Tarifs – Auto-école Dubard",
  description:
    "Tarifs détaillés TTC de l'Auto-école Dubard : formations au code, leçons de conduite, forfaits permis B, conduite accompagnée et supervisée à La Réunion.",
};

export default function Tarifs() {
  return (
    <>
      <header className="header">
        <div className="header__inner">
          <div className="header__brand">
            <a href="/" className="logo">
              <div className="logo__mark">D</div>
              <div className="logo__text">
                <span className="logo__line-1">AUTO-ÉCOLE</span>
                <span className="logo__line-2">DUBARD</span>
              </div>
            </a>
          </div>
          <div className="header__right">
            <a href="/" className="nav__cta nav__cta--desktop">
              Retour au site
              <span>↗</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* EN-TÊTE */}
        <section className="section section--light" aria-label="Tarifs" style={{ paddingBottom: "2rem" }}>
          <div className="container">
            <div className="section__heading fade-in">
              <div className="section__eyebrow">Transparence</div>
              <h1 className="section__title">Nos tarifs</h1>
              <p className="section__subtitle">
                Tous les prix sont indiqués en euros TTC. Tarifs en vigueur au{" "}
                {TARIFS_DATE}.
              </p>
            </div>
          </div>
        </section>

        {/* TARIFS UNITAIRES — THÉORIE */}
        <section className="section section--white" aria-label="Tarifs unitaires théorie" style={{ paddingTop: "2.5rem" }}>
          <div className="container">
            <h2 className="tarifs__section-title fade-in">
              Tarifs unitaires — Théorie
            </h2>
            <div className="tarifs__table-wrap fade-in">
              <table className="tarifs__table">
                <thead>
                  <tr>
                    <th>Prestation</th>
                    <th>Durée</th>
                    <th>Prix TTC</th>
                  </tr>
                </thead>
                <tbody>
                  {UNITAIRES_THEORIE.map((t) => (
                    <tr key={t.prestation}>
                      <td>{t.prestation}</td>
                      <td>{t.duree}</td>
                      <td>
                        <strong>
                          {t.prix !== null
                            ? `${t.prix.toLocaleString("fr-FR")},00 €`
                            : t.label}
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2
              className="tarifs__section-title fade-in"
              style={{ marginTop: "3rem" }}
            >
              Tarifs unitaires — Pratique
            </h2>
            <div className="tarifs__table-wrap fade-in">
              <table className="tarifs__table">
                <thead>
                  <tr>
                    <th>Prestation</th>
                    <th>Durée</th>
                    <th>Prix TTC</th>
                  </tr>
                </thead>
                <tbody>
                  {UNITAIRES_PRATIQUE.map((t) => (
                    <tr key={t.prestation}>
                      <td>{t.prestation}</td>
                      <td>{t.duree}</td>
                      <td>
                        <strong>{t.prix.toLocaleString("fr-FR")},00 €</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FORFAITS */}
        <section className="section section--light" aria-label="Forfaits">
          <div className="container">
            <div className="section__heading fade-in">
              <div className="section__eyebrow">Forfaits</div>
              <h2 className="section__title">Nos formules</h2>
              <p className="section__subtitle">
                Des forfaits adaptés à chaque parcours, combinant théorie et
                pratique. Chaque forfait correspond au socle minimum légal. Le
                nombre total d'heures est estimé lors de l'évaluation de départ ;
                les heures supplémentaires sont facturées à{" "}
                {formatPrix(HEURE_SUPPLEMENTAIRE)} l'heure.
              </p>
            </div>

            <div className="grid grid--3 fade-in">
              {/* Forfait Théorie */}
              <div className="card">
                <div className="card__eyebrow">Théorie seule</div>
                <div className="card__title">{FORFAIT_CODE.nom}</div>
                <div className="tarifs__price">
                  {formatPrix(FORFAIT_CODE.prix)}<span> TTC</span>
                </div>
                <ul className="card__list">
                  {FORFAIT_CODE.contenu.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Forfait Pratique BVM 20h */}
              <div className="card">
                <div className="card__eyebrow">Boîte manuelle</div>
                <div className="card__title">{FORFAIT_MANUELLE_20H.nom}</div>
                <div className="tarifs__price">
                  À partir de {formatPrix(FORFAIT_MANUELLE_20H.prix)}
                  <span> TTC</span>
                </div>
                <ul className="card__list">
                  {FORFAIT_MANUELLE_20H.contenu.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Forfait Pratique BEA */}
              <div className="card">
                <div className="card__eyebrow">Boîte automatique</div>
                <div className="card__title">{FORFAIT_AUTO_13H.nom}</div>
                <div className="tarifs__price">
                  À partir de {formatPrix(FORFAIT_AUTO_13H.prix)}
                  <span> TTC</span>
                </div>
                <ul className="card__list">
                  {FORFAIT_AUTO_13H.contenu.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Conduite supervisée */}
              <div className="card">
                <div className="card__eyebrow">Option</div>
                <div className="card__title">{OPTION_SUPERVISEE.nom}</div>
                <div className="tarifs__price">
                  {formatPrix(OPTION_SUPERVISEE.prix)}<span> TTC</span>
                </div>
                <p className="card__text">{OPTION_SUPERVISEE.description}</p>
              </div>

              {/* AAC */}
              <div className="card">
                <div className="card__eyebrow">Option – Dès 15 ans</div>
                <div className="card__title">{OPTION_ACCOMPAGNEE.nom}</div>
                <div className="tarifs__price">
                  {formatPrix(OPTION_ACCOMPAGNEE.prix)}<span> TTC</span>
                </div>
                <p className="card__text">{OPTION_ACCOMPAGNEE.description}</p>
              </div>

              {/* Passerelle auto → manuelle */}
              <div className="card">
                <div className="card__eyebrow">Formation complémentaire</div>
                <div className="card__title">{PASSERELLE.nom}</div>
                <div className="tarifs__price">
                  {formatPrix(PASSERELLE.prix)}<span> TTC</span>
                </div>
                <p className="card__text">{PASSERELLE.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* FORFAITS COMBINÉS */}
        <section className="section section--dark" aria-label="Forfaits combinés">
          <div className="container">
            <div className="section__heading fade-in">
              <div className="section__eyebrow">Tout compris</div>
              <h2 className="section__title">Forfaits combinés Code + Conduite</h2>
              <p className="section__subtitle">
                La formule la plus complète pour passer votre permis B.
              </p>
            </div>

            <div className="grid grid--2 fade-in">
              <div className="card">
                <div className="card__eyebrow">Forfait complet</div>
                <div className="card__title">{COMBINE_MANUELLE_20H.nom}</div>
                <div className="tarifs__price tarifs__price--highlight">
                  {formatPrix(COMBINE_MANUELLE_20H.prix)}<span> TTC</span>
                </div>
                <p className="card__text">{COMBINE_MANUELLE_20H.description}</p>
                <a href="/#contact" className="card__cta">
                  Demander un devis <span>→</span>
                </a>
              </div>

              <div className="card">
                <div className="card__eyebrow">Forfait complet</div>
                <div className="card__title">{COMBINE_AUTO_13H.nom}</div>
                <div className="tarifs__price tarifs__price--highlight">
                  {formatPrix(COMBINE_AUTO_13H.prix)}<span> TTC</span>
                </div>
                <p className="card__text">{COMBINE_AUTO_13H.description}</p>
                <a href="/#contact" className="card__cta">
                  Demander un devis <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FINANCEMENT */}
        <section className="section section--white" id="financement" aria-label="Financement">
          <div className="container">
            <div className="section__heading fade-in">
              <div className="section__eyebrow">Aides et financement</div>
              <h2 className="section__title">Comment financer votre permis ?</h2>
              <p className="section__subtitle">
                Notre certification Qualiopi (agence de Saint-Louis) vous permet
                d'accéder à de nombreux dispositifs de financement publics ou
                mutualisés.
              </p>
            </div>

            <div className="grid grid--2 fade-in">
              <div className="card--soft">
                <div className="card__eyebrow">Financement principal</div>
                <h3 className="card__title">
                  Compte Personnel de Formation (CPF)
                </h3>
                <p className="card__text">
                  Vous avez 16 ans ou plus et êtes salarié(e), demandeur
                  d'emploi ou travailleur indépendant ? Vous cumulez chaque
                  année des droits à la formation sur votre Compte Personnel
                  de Formation.
                </p>
                <ul className="card__list">
                  <li>
                    <strong>Éligibilité :</strong> formation au permis B
                    (catégorie B, boîte manuelle ou automatique) — uniquement la première obtention
                  </li>
                  <li>
                    <strong>Condition :</strong> l'obtention du permis doit
                    contribuer à la réalisation d'un projet professionnel ou
                    à favoriser la sécurisation de votre parcours
                    professionnel
                  </li>
                  <li>
                    <strong>Montant :</strong> dépend de vos droits acquis
                    (consultez votre solde en ligne)
                  </li>
                  <li>
                    <strong>Comment faire :</strong> créez votre compte sur{" "}
                    <a
                      href="https://www.moncompteformation.gouv.fr"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      moncompteformation.gouv.fr
                    </a>{" "}
                    et recherchez notre auto-école
                  </li>
                </ul>
                <p className="card__text" style={{ marginTop: "0.75rem", fontSize: "0.85rem", opacity: 0.8 }}>
                  Éligibilité CPF : agence de Saint-Louis uniquement
                  (certification Qualiopi).
                </p>
              </div>

              <div className="card--soft">
                <div className="card__eyebrow">Jeunes de 15 à 25 ans</div>
                <h3 className="card__title">
                  Permis à 1 € par jour
                </h3>
                <p className="card__text">
                  Dispositif de l'État permettant aux jeunes de 15 à 25 ans
                  de bénéficier d'un prêt à taux zéro pour financer leur
                  formation au permis de conduire.
                </p>
                <ul className="card__list">
                  <li>
                    <strong>Montant :</strong> 600 €, 800 €, 1 000 € ou
                    1 200 € selon le forfait choisi
                  </li>
                  <li>
                    <strong>Remboursement :</strong> 30 € par mois (soit
                    environ 1 € par jour)
                  </li>
                  <li>
                    <strong>Intérêts :</strong> pris en charge par l'État
                  </li>
                  <li>
                    <strong>Comment faire :</strong> se renseigner auprès de
                    notre agence et d'un établissement bancaire partenaire
                  </li>
                </ul>
              </div>

              <div className="card--soft">
                <div className="card__eyebrow">Demandeurs d'emploi</div>
                <h3 className="card__title">
                  France Travail (ex-Pôle emploi)
                </h3>
                <p className="card__text">
                  Plusieurs aides sont mobilisables si le permis de conduire
                  est nécessaire à votre projet de retour à l'emploi :
                </p>
                <ul className="card__list">
                  <li>
                    <strong>AIF (Aide Individuelle à la Formation) :</strong>{" "}
                    financement total ou partiel de la formation au permis
                  </li>
                  <li>
                    <strong>Bon de commande :</strong> certaines agences
                    France Travail délivrent directement un bon de commande
                  </li>
                  <li>
                    <strong>Comment faire :</strong> en parler avec votre
                    conseiller France Travail qui pourra étudier votre
                    éligibilité
                  </li>
                </ul>
              </div>

              <div className="card--soft">
                <div className="card__eyebrow">Autres dispositifs</div>
                <h3 className="card__title">
                  Aides complémentaires
                </h3>
                <ul className="card__list">
                  <li>
                    <strong>Mission Locale :</strong> pour les jeunes de 16
                    à 25 ans, aide au financement du permis dans le cadre
                    d'un parcours d'insertion professionnelle
                  </li>
                  <li>
                    <strong>OPCO :</strong> si vous êtes salarié(e) en
                    contrat d'apprentissage ou de professionnalisation,
                    votre employeur peut mobiliser les fonds de son OPCO
                  </li>
                  <li>
                    <strong>Conseil Régional / Département :</strong>{" "}
                    certaines collectivités proposent des aides au permis
                    pour les jeunes ou les publics en insertion
                  </li>
                  <li>
                    <strong>FASTT :</strong> aide au permis pour les
                    travailleurs intérimaires
                  </li>
                </ul>
              </div>
            </div>

            <div
              className="evaluation__footer fade-in"
              style={{ maxWidth: 780, margin: "2rem auto 0" }}
            >
              <p>
                <strong>Besoin d'aide pour votre dossier de financement ?</strong>{" "}
                Notre équipe vous accompagne dans les démarches administratives
                pour mobiliser vos droits. Contactez-nous au{" "}
                <strong>0262 26 11 57</strong> (Saint-Louis) ou au{" "}
                <strong>0262 39 73 22</strong> (La Rivière), ou par email à{" "}
                <a href="mailto:saintlouis@ecdubard.com">
                  saintlouis@ecdubard.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* INFORMATIONS COMPLÉMENTAIRES */}
        <section className="section section--light" aria-label="Informations complémentaires">
          <div className="container" style={{ maxWidth: 720 }}>
            <div className="legal-content fade-in">
              <h2>Informations complémentaires</h2>
              <p>
                <strong>Moyens de paiement acceptés :</strong> carte bancaire,
                espèces, chèque, virement bancaire. Paiement en plusieurs fois
                possible (jusqu'à 4 fois sans frais).
              </p>
              <p>
                Les tarifs incluent l'ensemble des prestations mentionnées. Toute
                prestation supplémentaire (leçons additionnelles, nouvelle
                présentation à l'examen, etc.) sera facturée au tarif unitaire en
                vigueur.
              </p>
              <p>
                Pour toute question ou demande de devis personnalisé,{" "}
                <a href="/#contact">contactez-nous</a>.
              </p>
              <p className="legal-content__date">
                Mis à jour le {TARIFS_DATE}.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__inner">
            <div>
              <div>
                © {new Date().getFullYear()} Auto-école Dubard – Tous droits
                réservés.
              </div>
              <div className="footer__agrements">
                Agréments et déclaration d'activité : E 21 974 0023 0 (Saint-Louis) – E 21 974 0024 0 (La Rivière) | NDA : 04 97 35306 97
              </div>
            </div>
            <div className="footer__links">
              <a href="/">Accueil</a>
              <a href="/formations">Formations</a>
              <a href="/informations">Informations</a>
              <a href="/tarifs">Tarifs</a>
              <a href="/mentions-legales">Mentions légales</a>
              <a href="/cgv">CGV</a>
              <a href="/reclamations">Réclamations</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
