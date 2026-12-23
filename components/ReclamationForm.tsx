"use client";

import type { FormEvent } from "react";
import { useState } from "react";

export default function ReclamationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/reclamation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: data.get("nom"),
          email: data.get("email"),
          telephone: data.get("telephone"),
          agence: data.get("agence"),
          objet: data.get("objet"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Erreur serveur");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="reclamation__form" onSubmit={handleSubmit}>
      <div className="form__row">
        <label htmlFor="rec-nom" className="form__label">
          Nom et prénom *
        </label>
        <input
          type="text"
          id="rec-nom"
          name="nom"
          className="form__input"
          required
          autoComplete="name"
        />
      </div>
      <div className="form__row">
        <label htmlFor="rec-email" className="form__label">
          Email *
        </label>
        <input
          type="email"
          id="rec-email"
          name="email"
          className="form__input"
          required
          autoComplete="email"
        />
      </div>
      <div className="form__row">
        <label htmlFor="rec-tel" className="form__label">
          Téléphone
        </label>
        <input
          type="tel"
          id="rec-tel"
          name="telephone"
          className="form__input"
          autoComplete="tel"
        />
      </div>
      <div className="form__row">
        <label htmlFor="rec-agence" className="form__label">
          Agence concernée *
        </label>
        <select
          id="rec-agence"
          name="agence"
          className="form__select"
          required
        >
          <option value="">Sélectionnez</option>
          <option value="saintlouis">Saint-Louis</option>
          <option value="lariviere">La Rivière</option>
        </select>
      </div>
      <div className="form__row">
        <label htmlFor="rec-objet" className="form__label">
          Objet de la réclamation *
        </label>
        <input
          type="text"
          id="rec-objet"
          name="objet"
          className="form__input"
          required
        />
      </div>
      <div className="form__row">
        <label htmlFor="rec-message" className="form__label">
          Description détaillée de votre réclamation *
        </label>
        <textarea
          id="rec-message"
          name="message"
          className="form__textarea"
          rows={6}
          required
        />
      </div>

      <button
        type="submit"
        className="nav__cta"
        disabled={status === "sending"}
      >
        {status === "sending"
          ? "Envoi en cours…"
          : "Envoyer ma réclamation"}
      </button>

      {status === "sent" && (
        <p className="reclamation__success">
          Votre réclamation a bien été envoyée. Vous recevrez un accusé de
          réception sous 48 heures ouvrées.
        </p>
      )}
      {status === "error" && (
        <p className="reclamation__error">
          Une erreur est survenue. Veuillez réessayer ou nous contacter
          directement par téléphone.
        </p>
      )}
    </form>
  );
}
