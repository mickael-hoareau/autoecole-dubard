// app/page.tsx
import Image from "next/image";
import { Header } from "@/components/Header";
import { ContactSection } from "@/components/ContactSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CountUp } from "@/components/CountUp";
import {
  getCompanyRating,
  getCompanySurveys,
  getCompanyInfo,
  computeAverageRating,
  computeSurveyRating,
  formatDate,
} from "@/lib/opinionsystem";

export const revalidate = 86400; // ISR : rebuild toutes les 24h

function renderStars(rating: number) {
  const stars = [];
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.3;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  for (let i = 0; i < full; i++) {
    stars.push(
      <span key={`full-${i}`} className="avis__star">
        &#9733;
      </span>
    );
  }
  if (hasHalf) {
    stars.push(
      <span key="half" className="avis__star--half">
        &#9733;
      </span>
    );
  }
  for (let i = 0; i < empty; i++) {
    stars.push(
      <span key={`empty-${i}`} className="avis__star--empty">
        &#9733;
      </span>
    );
  }
  return stars;
}

export default async function HomePage() {
  // Fetch avis OpinionSystem côté serveur
  let rating = null;
  let surveys: Awaited<ReturnType<typeof getCompanySurveys>> = [];
  let companyInfo = null;

  try {
    [rating, surveys, companyInfo] = await Promise.all([
      getCompanyRating(),
      getCompanySurveys(6),
      getCompanyInfo(),
    ]);
  } catch (err) {
    console.error("Erreur fetch OpinionSystem:", err);
  }

  const averageRating = rating ? computeAverageRating(rating) : null;
  const totalReviews = rating ? rating.survey_total : 0;
  return (
    <>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="hero" id="hero" aria-label="Présentation">
          <div className="hero__bg">
            <Image
              src="/photos/facade-saint-louis.jpg"
              alt=""
              fill
              sizes="100vw"
              priority
              className="hero__bg-img"
            />
          </div>
          <div className="container">
              <div className="hero__content">
                <div className="hero__eyebrow">
                  <span>Inscriptions ouvertes — Février &amp; Mars 2027</span>
                </div>
                <h1 className="hero__title">
                  Ton permis,<br />
                  <span className="hero__highlight">structuré</span> pour réussir.
                </h1>
                <p className="hero__text">
                  Stage code intensif, simulateur de conduite et accompagnement
                  personnalisé. On te prépare vraiment, pas juste sur le papier.
                </p>
                <div className="hero__ctas">
                  <a href="#contact" className="btn btn--primary">
                    Réserver un appel découverte →
                  </a>
                  <a href="#code" className="btn btn--ghost">
                    Découvrir le Code Challenge
                  </a>
                </div>
              </div>
          </div>
          <div className="hero__scroll" aria-hidden="true">
            <div className="hero__scroll-line" />
          </div>
        </section>

        {/* QUEL PARCOURS POUR TOI ? */}
        <section className="section section--white" id="parcours" aria-label="Trouver ton parcours">
          <div className="container">
            <ScrollReveal className="section__heading">
              <h2 className="section__title">Chaque situation est différente.<br />On t&apos;oriente vers la bonne formule.</h2>
              <p className="section__subtitle">
                Dis-nous où tu en es, on s&apos;occupe du reste. Pas de surprises, pas de petites lignes.
              </p>
            </ScrollReveal>

            <ScrollReveal className="pathways" stagger={150}>
              <a href="#accompagnee" className="pathway">
                <span className="pathway__age">15+</span>
                <h3 className="pathway__title">Tu veux anticiper avec la conduite accompagnée</h3>
                <p className="pathway__text">
                  Commence tôt, roule avec tes parents, et arrive confiant le jour de l&apos;examen.
                </p>
                <span className="pathway__cta">
                  Voir le parcours AAC <span>→</span>
                </span>
              </a>

              <a href="#permis-b" className="pathway">
                <span className="pathway__age">17+</span>
                <h3 className="pathway__title">Tu veux passer ton permis</h3>
                <p className="pathway__text">
                  Code + conduite dans un parcours structuré. On te dit exactement où tu en es à chaque étape.
                </p>
                <span className="pathway__cta">
                  Voir le programme Permis B <span>→</span>
                </span>
              </a>

              <a href="#code" className="pathway">
                <span className="pathway__age">Code</span>
                <h3 className="pathway__title">Tu veux d&apos;abord réussir le code</h3>
                <p className="pathway__text">
                  Stage intensif sur 2 semaines. 38 heures en salle, encadré, corrigé et guidé.
                </p>
                <span className="pathway__cta">
                  Découvrir le Code Challenge <span>→</span>
                </span>
              </a>
            </ScrollReveal>
          </div>
        </section>

        {/* CODE CHALLENGE */}
        <section className="section section--dark section--generous" id="code" aria-label="Code Challenge">
          <div className="container">
            <ScrollReveal className="section__heading">
              <h2 className="section__title">
                Le Code Challenge : 2 semaines pour décrocher ton code.
              </h2>
              <p className="section__subtitle">
                Stage intensif encadré. Cours en salle, entraînements ciblés, corrections en direct. Tu ne révises plus seul : on te guide jusqu&apos;à l&apos;examen.
              </p>
            </ScrollReveal>
            <ScrollReveal className="photo-banner">
              <Image
                src="/photos/cours-code-action.jpg"
                alt="Cours de code en salle : formatrice au tableau interactif devant un groupe d'élèves attentifs"
                width={1200}
                height={1600}
                sizes="(max-width: 768px) 100vw, 80vw"
                className="photo-banner__img"
              />
            </ScrollReveal>

            <ScrollReveal className="code-stats">
              <div className="code-stats__grid">
                <div className="code-stats__card">
                  <div className="code-stats__value"><CountUp end={8} duration={800} /></div>
                  <div className="code-stats__label">stages en 2026</div>
                </div>
                <div className="code-stats__card">
                  <div className="code-stats__value"><CountUp end={216} duration={1200} /></div>
                  <div className="code-stats__label">participations</div>
                </div>
                <div className="code-stats__card">
                  <div className="code-stats__value"><CountUp end={175} duration={1200} /></div>
                  <div className="code-stats__label">réussites au code</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="code-next-session">
              <p className="code-next-session__text">
                Prochaines sessions :
              </p>
              <ul className="code-next-session__list">
                <li><strong>15 au 25 février 2027</strong></li>
                <li><strong>16 au 26 mars 2027</strong> — vacances scolaires</li>
              </ul>
              <a href="#contact" className="btn btn--primary">
                S&apos;inscrire à un stage →
              </a>
            </ScrollReveal>
          </div>
        </section>



{/* FORMATION PRATIQUE — Permis B + Simulateur + Boîte auto fusionnés */}
<section className="section section--light" id="permis-b" aria-label="Formation pratique">
  <div className="container">
    <ScrollReveal className="section__heading">
      <h2 className="section__title">
        Ta formation pratique, étape par étape.
      </h2>
      <p className="section__subtitle">
        Pas d&apos;heures empilées au hasard. Un parcours découpé en 4 étapes claires, avec simulateur de conduite pour démarrer en confiance.
      </p>
    </ScrollReveal>

    <div className="photo-banner photo-banner--wide fade-in">
      <Image
        src="/photos/voiture-dubard.jpg"
        alt="Peugeot 208 aux couleurs de l'auto-école Dubard, prête pour les leçons de conduite"
        width={1200}
        height={900}
        sizes="(max-width: 768px) 100vw, 80vw"
        className="photo-banner__img"
      />
    </div>

    <ScrollReveal className="steps-timeline" stagger={100}>
      <div className="step">
        <span className="step__number">1</span>
        <div>
          <h3 className="step__title">Bases techniques</h3>
          <p className="step__text">Prise en main du véhicule, position, regard, trajectoires. Tu commences sur simulateur pour acquérir les réflexes sans pression.</p>
        </div>
      </div>
      <div className="step">
        <span className="step__number">2</span>
        <div>
          <h3 className="step__title">Circulation simple</h3>
          <p className="step__text">Ronds-points, priorités, intersections : tu apprends à lire la route et anticiper les autres usagers.</p>
        </div>
      </div>
      <div className="step">
        <span className="step__number">3</span>
        <div>
          <h3 className="step__title">Trafic réel</h3>
          <p className="step__text">Zones denses, dépassements, voies rapides. On multiplie les situations pour que rien ne soit nouveau le jour J.</p>
        </div>
      </div>
      <div className="step">
        <span className="step__number">4</span>
        <div>
          <h3 className="step__title">Préparation examen</h3>
          <p className="step__text">Conditions réelles, gestion du stress, rappel des erreurs éliminatoires fréquentes.</p>
        </div>
      </div>
    </ScrollReveal>

    <ScrollReveal className="formation-options">
      <div className="formation-option">
        <h3 className="formation-option__title">Boîte automatique</h3>
        <p className="formation-option__text">
          Moins de mécanique, plus d&apos;analyse. Après le permis, une passerelle de 7h te permet de conduire aussi en boîte manuelle.
        </p>
      </div>
      <div className="formation-option">
        <h3 className="formation-option__title">Simulateur de conduite</h3>
        <p className="formation-option__text">
          Triple écran, exercices progressifs. Tu travailles démarrages, freinages et trajectoires en toute sécurité avant la vraie voiture.
        </p>
      </div>
    </ScrollReveal>

    <div className="section__cta fade-in">
      <a href="#contact" className="btn btn--primary">Parler avec un formateur →</a>
    </div>
  </div>
</section>
{/* CONDUITE ACCOMPAGNÉE / SUPERVISÉE — condensé */}
<section className="section section--white section--compact" id="accompagnee" aria-label="Conduite accompagnée">
  <div className="container">
    <ScrollReveal className="section__heading">
      <h2 className="section__title">
        Conduite accompagnée ou supervisée : des kilomètres avant le jour J.
      </h2>
    </ScrollReveal>

    <ScrollReveal className="compare">
      <div className="compare__option">
        <p className="compare__label">Dès 15 ans</p>
        <h3 className="card__title">Accompagnée (AAC)</h3>
        <p className="card__text">
          Formation initiale avec nous, puis conduite longue durée avec un accompagnateur. Retours réguliers pour ajuster.
        </p>
      </div>

      <div className="compare__divider" />

      <div className="compare__option">
        <p className="compare__label compare__label--warm">Dès 18 ans</p>
        <h3 className="card__title">Supervisée</h3>
        <p className="card__text">
          Après ta formation, continue à rouler avec un accompagnateur pour gagner en confiance avant l&apos;examen.
        </p>
        <a href="#contact" className="card__cta">
          En savoir plus <span>→</span>
        </a>
      </div>
    </ScrollReveal>
  </div>
</section>
{/* TÉMOIGNAGES — section simplifiée, pillars supprimés, Qualiopi déplacé au footer */}
<section className="section section--dark section--generous" id="pedagogie" aria-label="Témoignages">
  <div className="container">
    <ScrollReveal className="section__heading">
      <h2 className="section__title">Ils ont obtenu leur permis avec nous.</h2>
    </ScrollReveal>

    <ScrollReveal className="eleves-reussite">
      <div className="eleves-reussite__photo">
        <Image
          src="/photos/eleve-permis-reussi.jpg"
          alt="Élève souriant avec son permis de conduire fraîchement obtenu"
          width={1200}
          height={1600}
          sizes="(max-width: 768px) 45vw, 280px"
          className="eleves-reussite__img"
        />
      </div>
      <div className="eleves-reussite__photo">
        <Image
          src="/photos/eleve-permis-montagnes.jpg"
          alt="Élève heureuse avec son permis de conduire, montagnes en arrière-plan"
          width={1200}
          height={1600}
          sizes="(max-width: 768px) 45vw, 280px"
          className="eleves-reussite__img"
        />
      </div>
    </ScrollReveal>

    <ScrollReveal className="section__heading avis__heading">
      <h3 className="section__title">Ce que disent nos élèves</h3>
    </ScrollReveal>

    {averageRating !== null && totalReviews > 0 ? (
      <>
        <div className="avis__header fade-in">
          <div className="avis__score">
            <span className="avis__score-value">{averageRating}</span>
            <span className="avis__score-max">/5</span>
          </div>
          <div>
            <div className="avis__stars">
              {renderStars(averageRating)}
            </div>
            <p className="avis__count">{totalReviews} avis vérifiés</p>
          </div>
          {companyInfo?.certificate && (
            <a
              href={companyInfo.certificate}
              target="_blank"
              rel="noopener noreferrer"
              className="avis__link"
            >
              Voir tous les avis certifiés <span>↗</span>
            </a>
          )}
        </div>

        {surveys.length > 0 ? (
          <div className="avis__grid">
            {surveys.map((survey, i) => {
              const surveyNote = computeSurveyRating(survey);
              const authorName = survey.name || "Un(e) élève";
              return (
                <div
                  key={survey.survey_id || i}
                  className={`avis__card fade-in${i % 2 === 1 ? " fade-in--delayed" : ""}`}
                >
                  <div className="avis__stars avis__stars--small">
                    {renderStars(surveyNote)}
                  </div>
                  {survey.comment && (
                    <p className="avis__card-text">{survey.comment}</p>
                  )}
                  <div className="avis__card-footer">
                    <div>
                      <span className="avis__card-author">{authorName}</span>
                      <div className="avis__badge">
                        <span className="avis__badge-icon">OS</span>
                        <span className="avis__badge-text">OpinionSystem</span>
                      </div>
                    </div>
                    {survey.answer && (
                      <span className="avis__card-date">
                        {formatDate(survey.answer)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="avis__empty">Aucun avis disponible pour le moment.</p>
        )}

        {companyInfo?.survey && (
          <div className="avis__footer fade-in">
            <a
              href={companyInfo.survey}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              Tous les avis sur OpinionSystem
            </a>
          </div>
        )}
      </>
    ) : (
      <div className="testimonials">
        <div className="testimonial fade-in">
          &ldquo;Je pensais que le permis serait un parcours du combattant. Le fait d&apos;avoir un stage code, des heures sur
          simulateur et un programme clair m&apos;a vraiment rassurée. J&apos;ai compris ce que je travaillais à chaque leçon.&rdquo;
          <p className="testimonial__author">Élodie, 19 ans</p>
          <p className="testimonial__meta">Permis B – Boîte automatique</p>
        </div>
        <div className="testimonial fade-in fade-in--delayed">
          &ldquo;On savait où en était notre fils à chaque étape. Les bilans réguliers et l&apos;accompagnement en conduite supervisée
          nous ont permis d&apos;aborder l&apos;examen avec sérénité.&rdquo;
          <p className="testimonial__author">Parents de Lucas</p>
          <p className="testimonial__meta">Conduite accompagnée &amp; examen B</p>
        </div>
      </div>
    )}
  </div>
</section>


<ContactSection />


     </main>
     <footer className="footer">
  <div className="container">
    <div className="footer__inner">
      <div>
        <div className="footer__qualiopi">
          <span className="footer__qualiopi-badge">Q</span>
          <span>Certifiée Qualiopi — Actions de formation — <a href="/documents/certificat-qualiopi.pdf" target="_blank" rel="noopener noreferrer">Voir le certificat</a></span>
        </div>
        <div>© {new Date().getFullYear()} Auto-école Dubard – Tous droits réservés.</div>
        <div className="footer__agrements">
          Agréments et déclaration d'activité : E 21 974 0023 0 (Saint-Louis) – E 21 974 0024 0 (La Rivière) | NDA : 04 97 35306 97
        </div>
      </div>
      <nav className="footer__links" aria-label="Liens du pied de page">
        <a href="#hero">Accueil</a>
        <a href="#code">Stage Code</a>
        <a href="#permis-b">Permis B</a>
        <a href="#contact">Contact</a>
        <a href="/formations">Formations</a>
        <a href="/informations">Informations</a>
        <a href="/tarifs">Tarifs</a>
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/cgv">CGV</a>
        <a href="/reclamations">Réclamations</a>
        <a href="/disponibilites">Disponibilités</a>
      </nav>
    </div>
  </div>
</footer>

    </>
  );
}
