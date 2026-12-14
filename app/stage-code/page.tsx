// app/stage-code/page.tsx
import type { Metadata } from "next";
import { StagePlanning } from "@/components/StagePlanning";
import { LIENS, SESSION } from "@/lib/stage-code";

export const metadata: Metadata = {
  title: "Bienvenue dans le Code Challenge – Auto-école Dubard",
  description:
    "Toutes les informations clés de ton stage de code : planning, thèmes abordés, groupe WhatsApp, application Kopilote et infos pratiques.",
  // Page destinée aux élèves inscrits : accessible par lien ou QR code,
  // mais volontairement absente des moteurs de recherche et du sitemap.
  robots: { index: false, follow: false },
};

export default function StageCode() {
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
        {/* ACCUEIL */}
        <section className="section section--white">
          <div className="container">
            <div className="section__heading fade-in">
              <p className="section__eyebrow">{SESSION.label}</p>
              <h1 className="section__title">
                Bienvenue dans le Code Challenge 🚀
              </h1>
              <p className="section__subtitle">
                Tu es ici pour progresser vite, comprendre en profondeur et te
                présenter à l&apos;examen dans les meilleures conditions.
                Pendant ces 8 journées, tu vas couvrir les 10 thèmes officiels
                du code et poser les bases théoriques qui rendront ta conduite
                bien plus facile ensuite.
              </p>
              <p className="section__subtitle">
                Pose tes questions, fais des pauses si tu en as besoin, et
                participe activement : c&apos;est comme ça qu&apos;on apprend le
                mieux. 💪
              </p>
            </div>

            {/* LIENS ESSENTIELS */}
            <div className="stage__links fade-in">
              <div className="stage__link-card">
                <div className="card__eyebrow">💬 Le groupe de la session</div>
                <h2 className="card__title">Rejoins le groupe WhatsApp</h2>
                <p className="card__text">
                  Les infos de dernière minute, les corrections partagées et tes
                  questions entre deux séances, c&apos;est là que ça se passe.
                  {LIENS.whatsappNom && (
                    <>
                      {" "}
                      Le groupe de ta session s&apos;appelle{" "}
                      <strong>{LIENS.whatsappNom}</strong>.
                    </>
                  )}
                </p>
                {LIENS.whatsapp ? (
                  <a
                    href={LIENS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stage__btn stage__btn--whatsapp"
                  >
                    Rejoindre le groupe
                    <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <p className="stage__pending">
                    Le lien du groupe te sera communiqué en salle le premier
                    jour.
                  </p>
                )}
                {LIENS.qrWhatsapp && (
                  <img
                    src={LIENS.qrWhatsapp}
                    alt="QR code d'accès au groupe WhatsApp de la session"
                    className="stage__qr"
                    width={180}
                    height={180}
                  />
                )}
              </div>

              <div className="stage__link-card">
                <div className="card__eyebrow">📲 Ton outil d&apos;entraînement</div>
                <h2 className="card__title">Installe l&apos;application Kopilote</h2>
                <p className="card__text">
                  C&apos;est là que tu retrouves tes séries, tes statistiques par
                  thème et ton suivi pédagogique. Installe-la dès aujourd&apos;hui,
                  on s&apos;en sert tous les jours.
                </p>
                <div className="stage__btn-row">
                  <a
                    href={LIENS.kopiloteAndroid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stage__btn"
                  >
                    Android
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={LIENS.kopiloteIos}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stage__btn"
                  >
                    iPhone
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PLANNING */}
        <section className="section section--light" id="planning">
          <div className="container">
            <div className="section__heading fade-in">
              <p className="section__eyebrow">📅 Le déroulé</p>
              <h2 className="section__title">
                8 journées, 8 thèmes, une progression.
              </h2>
              <p className="section__subtitle">
                Touche un thème pour voir ce qu&apos;on y aborde. Coche-le quand
                tu l&apos;as revu de ton côté : ta progression reste enregistrée
                sur ton téléphone.
              </p>
            </div>

            <div className="stage__planning fade-in">
              <StagePlanning />
            </div>
          </div>
        </section>

        {/* INFOS PRATIQUES */}
        <section className="section section--white" id="infos">
          <div className="container">
            <div className="section__heading fade-in">
              <p className="section__eyebrow">Infos pratiques</p>
              <h2 className="section__title">Tout ce qu&apos;il faut savoir.</h2>
            </div>

            <div className="grid grid--2">
              <div className="card--soft fade-in">
                <div className="card__eyebrow">Horaires &amp; lieu</div>
                <h3 className="card__title">Où et quand ?</h3>
                <ul className="card__list">
                  {SESSION.horaires.map((creneau) => (
                    <li key={creneau.creneau}>
                      <strong>{creneau.creneau}</strong> — {creneau.contenu}
                    </li>
                  ))}
                  <li>{SESSION.jourLibre}</li>
                </ul>
                <p className="card__meta">{SESSION.lieu}</p>
              </div>

              <div className="card fade-in fade-in--delayed">
                <div className="card__eyebrow">Ta checklist</div>
                <h3 className="card__title">À apporter chaque jour</h3>
                <ul className="card__list">
                  {SESSION.aApporter.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="card__meta">
                  Un empêchement ? Préviens-nous le plus tôt possible au{" "}
                  <a href={`tel:${LIENS.telephone}`}>
                    {LIENS.telephoneAffiche}
                  </a>{" "}
                  — on cale un rattrapage.
                </p>
              </div>
            </div>

            <div className="stage__contact fade-in">
              <p>
                Une question sur ta formation ? Appelle-nous au{" "}
                <a href={`tel:${LIENS.telephone}`}>{LIENS.telephoneAffiche}</a>{" "}
                ou écris à{" "}
                <a href={`mailto:${LIENS.email}`}>{LIENS.email}</a>.
              </p>
              <p className="stage__contact-note">
                Référent pédagogique, qualité et handicap : Mickael HOAREAU. Le
                détail complet de la formation (objectifs, tarifs, modalités
                d&apos;évaluation, accessibilité) est disponible sur la page{" "}
                <a href="/formations">Nos formations</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
