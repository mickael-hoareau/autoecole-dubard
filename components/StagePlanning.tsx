"use client";

import { useEffect, useState } from "react";
import { PLANNING, SESSION, formaterDate } from "@/lib/stage-code";

const CLE_STOCKAGE = `stage-code:${SESSION.debut}`;

/** Date du jour au format AAAA-MM-JJ, dans le fuseau de l'élève. */
function aujourdhui(): string {
  const maintenant = new Date();
  const mois = String(maintenant.getMonth() + 1).padStart(2, "0");
  const jour = String(maintenant.getDate()).padStart(2, "0");
  return `${maintenant.getFullYear()}-${mois}-${jour}`;
}

export function StagePlanning() {
  // Calculées après le montage : elles dépendent de la date locale de l'élève
  // et ne doivent donc pas participer au rendu serveur.
  const [dateDuJour, setDateDuJour] = useState<string | null>(null);
  const [revises, setRevises] = useState<string[]>([]);
  const [ouvert, setOuvert] = useState<string | null>(null);

  useEffect(() => {
    setDateDuJour(aujourdhui());

    try {
      const brut = localStorage.getItem(CLE_STOCKAGE);
      if (brut) setRevises(JSON.parse(brut));
    } catch {
      // Navigation privée ou stockage bloqué : on continue sans suivi.
    }
  }, []);

  // À l'arrivée, on déplie le thème du jour.
  useEffect(() => {
    if (!dateDuJour) return;
    const duJour = PLANNING.find((j) => j.date === dateDuJour);
    if (duJour) setOuvert(duJour.id);
  }, [dateDuJour]);

  const basculerRevise = (id: string) => {
    setRevises((actuels) => {
      const suivants = actuels.includes(id)
        ? actuels.filter((x) => x !== id)
        : [...actuels, id];

      try {
        localStorage.setItem(CLE_STOCKAGE, JSON.stringify(suivants));
      } catch {
        // Rien à faire : le suivi est un confort, pas une fonctionnalité critique.
      }

      return suivants;
    });
  };

  const journeeDuJour = dateDuJour
    ? PLANNING.find((j) => j.date === dateDuJour)
    : undefined;

  return (
    <>
      {journeeDuJour && (
        <div className="stage__today">
          <span className="stage__today-label">Aujourd&apos;hui</span>
          <strong className="stage__today-theme">
            {journeeDuJour.id} · {journeeDuJour.theme}
          </strong>
          <span className="stage__today-hours">
            9h00 – 12h00 &nbsp;·&nbsp; 13h00 – 15h00
          </span>
        </div>
      )}

      <div className="stage__progress">
        <span>
          {revises.length} / {PLANNING.length} thèmes marqués comme revus
        </span>
        <div
          className="stage__progress-bar"
          role="progressbar"
          aria-valuenow={revises.length}
          aria-valuemin={0}
          aria-valuemax={PLANNING.length}
          aria-label="Thèmes revus"
        >
          <div
            className="stage__progress-fill"
            style={{ transform: `scaleX(${revises.length / PLANNING.length})` }}
          />
        </div>
      </div>

      <ol className="stage__days">
        {PLANNING.map((journee) => {
          const estAujourdhui = journee.date === dateDuJour;
          const estPasse = dateDuJour !== null && journee.date < dateDuJour;
          const estRevise = revises.includes(journee.id);
          const estOuvert = ouvert === journee.id;

          return (
            <li
              key={journee.id}
              className={[
                "stage__day",
                estAujourdhui && "stage__day--today",
                estPasse && "stage__day--past",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <button
                type="button"
                className="stage__day-head"
                aria-expanded={estOuvert}
                aria-controls={`detail-${journee.id}`}
                onClick={() => setOuvert(estOuvert ? null : journee.id)}
              >
                <span className="stage__day-badge">{journee.id}</span>
                <span className="stage__day-titles">
                  <span className="stage__day-theme">{journee.theme}</span>
                  <span className="stage__day-date">
                    {formaterDate(journee.date)}
                    {estAujourdhui && (
                      <span className="stage__day-tag">Aujourd&apos;hui</span>
                    )}
                    {estRevise && (
                      <span className="stage__day-tag stage__day-tag--done">
                        ✓ Revu
                      </span>
                    )}
                  </span>
                </span>
                <span className="stage__day-chevron" aria-hidden="true">
                  {estOuvert ? "−" : "+"}
                </span>
              </button>

              {estOuvert && (
                <div className="stage__day-detail" id={`detail-${journee.id}`}>
                  <p className="stage__day-resume">{journee.resume}</p>
                  <ul className="stage__day-points">
                    {journee.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <label className="stage__day-check">
                    <input
                      type="checkbox"
                      checked={estRevise}
                      onChange={() => basculerRevise(journee.id)}
                    />
                    <span>J&apos;ai revu ce thème</span>
                  </label>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <p className="stage__note">{SESSION.jourLibre}</p>
    </>
  );
}
