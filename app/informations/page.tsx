// app/informations/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Informations – Auto-école Dubard",
  description:
    "Informations obligatoires : enjeux de la formation, règlement intérieur, tarifs, conduite accompagnée, réclamations, financements et accessibilité.",
};

export default function Informations() {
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
        <section
          className="section section--light"
          aria-label="Informations"
          style={{ paddingBottom: "2rem" }}
        >
          <div className="container">
            <div className="section__heading fade-in">
              <div className="section__eyebrow">Transparence</div>
              <h1 className="section__title">Informations</h1>
              <p className="section__subtitle">
                Retrouvez ci-dessous les documents et informations obligatoires
                relatifs à nos formations, conformément au label qualité et à la
                certification Qualiopi.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section section--white"
          aria-label="Documents"
          style={{ paddingTop: "2.5rem" }}
        >
          <div className="container">
            <div className="grid grid--2 fade-in">
              {/* 1. Enjeux de la formation */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 1.2</div>
                <h2 className="card__title">
                  Enjeux de la formation, déroulement et examens
                </h2>
                <p className="card__text">
                  Objectifs de la formation au permis de conduire, déroulement
                  des apprentissages théoriques et pratiques, et modalités de
                  présentation aux examens.
                </p>
                <a
                  href="/documents/1.2_Enjeux-deroulement-examens_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card__cta"
                >
                  Télécharger le PDF <span>↓</span>
                </a>
              </div>

              {/* 2. Règlement intérieur */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 1.3</div>
                <h2 className="card__title">Règlement intérieur</h2>
                <p className="card__text">
                  Règles de fonctionnement applicables à l'ensemble des élèves
                  et du personnel de l'auto-école, incluant les droits et
                  obligations de chacun.
                </p>
                <a
                  href="/documents/1.3_Reglement-interieur_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card__cta"
                >
                  Télécharger le PDF <span>↓</span>
                </a>
              </div>

              {/* 3. Tarifs */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 1.4</div>
                <h2 className="card__title">Tarifs</h2>
                <p className="card__text">
                  Grille tarifaire complète de nos formations et prestations.
                  Version imprimable disponible depuis la page tarifs
                  (Ctrl + P ou Cmd + P).
                </p>
                <a href="/tarifs" className="card__cta">
                  Consulter les tarifs <span>→</span>
                </a>
              </div>

              {/* 4. Rendez-vous post-permis */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 1.6</div>
                <h2 className="card__title">Rendez-vous post-permis</h2>
                <p className="card__text">
                  Le rendez-vous post-permis est une journée de formation de
                  7 heures, en groupe, entre 6 mois et 1 an après l'obtention
                  d'un premier permis (A1, A2, B1 ou B). Il réduit la période
                  probatoire de 3 à 2 ans, ou de 2 ans à 1 an et demi après
                  une conduite accompagnée, à condition de n'avoir commis
                  aucune infraction entraînant un retrait de points.
                </p>
                <p className="card__text">
                  L'Auto-école Dubard ne propose pas encore cette prestation.
                  Pour plus d'informations, renseignez-vous auprès de notre
                  accueil.
                </p>
                <a
                  href="/documents/1.6_Affiche-rendez-vous-post-permis_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card__cta"
                >
                  Télécharger le PDF <span>↓</span>
                </a>
              </div>

              {/* 5. Conduite accompagnée et supervisée */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 1.7</div>
                <h2 className="card__title">
                  Conduite accompagnée et supervisée
                </h2>
                <p className="card__text">
                  Modalités de la conduite accompagnée (AAC, dès 15 ans) et de
                  la conduite supervisée (dès 18 ans) : conditions d'accès,
                  rôle de l'accompagnateur, rendez-vous pédagogiques et plaque
                  CA.
                </p>
                <a
                  href="/documents/1.7_Affiche-conduite-accompagnee-supervisee_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card__cta"
                >
                  Télécharger le PDF <span>↓</span>
                </a>
              </div>

              {/* 6. Évaluation de départ et handicap */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 2.2</div>
                <h2 className="card__title">
                  Évaluation de départ et accueil des personnes en situation de
                  handicap
                </h2>
                <p className="card__text">
                  Déroulement de l'évaluation initiale de compétences et
                  dispositifs d'accueil et d'adaptation pour les personnes en
                  situation de handicap. Référent handicap : Mickael HOAREAU.
                </p>
                <a
                  href="/documents/2.2_Evaluation-de-depart-et-handicap_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card__cta"
                >
                  Télécharger le PDF <span>↓</span>
                </a>
              </div>

              {/* 7. Organisation des formations */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 3.1</div>
                <h2 className="card__title">Organisation des formations</h2>
                <p className="card__text">
                  Modalités d'organisation de nos formations théoriques et
                  pratiques : planning, méthodes pédagogiques, suivi de
                  progression et conditions de présentation aux examens.
                </p>
                <a
                  href="/documents/3.1_Organisation-des-formations_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card__cta"
                >
                  Télécharger le PDF <span>↓</span>
                </a>
              </div>

              {/* 8. Réclamations */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 7.4</div>
                <h2 className="card__title">Réclamations</h2>
                <p className="card__text">
                  Procédure de traitement des réclamations : comment formuler
                  une réclamation, délais de traitement, voies de recours et
                  médiation. Référent qualité et réclamations : Mickael HOAREAU.
                </p>
                <a href="/reclamations" className="card__cta">
                  Consulter la procédure <span>→</span>
                </a>
              </div>

              {/* 9. Financements */}
              <div className="card--soft">
                <div className="card__eyebrow">Critère 1.8</div>
                <h2 className="card__title">Financements</h2>
                <p className="card__text">
                  Certification Qualiopi et éligibilité au CPF pour l'agence de
                  Saint-Louis. Retrouvez tous les dispositifs de financement sur
                  notre page tarifs : CPF, permis à 1 € par jour, France
                  Travail, aides complémentaires.
                </p>
                <a href="/tarifs#financement" className="card__cta">
                  Voir les financements <span>→</span>
                </a>
              </div>
            </div>

            <div
              className="legal-content fade-in"
              style={{ maxWidth: 720, margin: "3rem auto 0" }}
            >
              <p className="legal-content__date">
                Mis à jour le 1er janvier 2027.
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
                Agréments et déclaration d'activité : E 21 974 0023 0
                (Saint-Louis) – E 21 974 0024 0 (La Rivière) | NDA : 04 97
                35306 97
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
