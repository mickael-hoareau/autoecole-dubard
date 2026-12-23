import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Resend } from "resend";
import { rateLimit } from "@/lib/rate-limit";

type ReclamationPayload = {
  nom?: string;
  email?: string;
  telephone?: string;
  agence?: string;
  objet?: string;
  message?: string;
};

function clean(v: unknown) {
  return typeof v === "string" ? v.trim() : "";
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const AGENCE_EMAILS: Record<string, string> = {
  saintlouis: "saintlouis@ecdubard.com",
  lariviere: "lariviere@ecdubard.com",
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ReclamationPayload;

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    if (!rateLimit(ip, 3)) {
      return NextResponse.json(
        { ok: false, error: "Trop de demandes. Réessayez plus tard." },
        { status: 429 }
      );
    }

    const nom = clean(body.nom);
    const email = clean(body.email);
    const telephone = clean(body.telephone);
    const agence = clean(body.agence);
    const objet = clean(body.objet);
    const message = clean(body.message);

    if (!nom || !email || !objet || !message || !agence) {
      return NextResponse.json(
        { ok: false, error: "Tous les champs obligatoires doivent être remplis." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Email invalide." },
        { status: 400 }
      );
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;

    if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL) {
      return NextResponse.json(
        { ok: false, error: "Configuration email manquante." },
        { status: 500 }
      );
    }

    const toEmail = AGENCE_EMAILS[agence] || "saintlouis@ecdubard.com";

    const resend = new Resend(RESEND_API_KEY);

    const subject = `Réclamation – ${escapeHtml(nom)} : ${escapeHtml(objet)}`;
    const html = `
      <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial; line-height:1.5;">
        <h2 style="margin:0 0 12px; color:#c0392b;">Nouvelle réclamation</h2>
        <p style="margin:0 0 8px;"><strong>Nom :</strong> ${escapeHtml(nom)}</p>
        <p style="margin:0 0 8px;"><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p style="margin:0 0 8px;"><strong>Téléphone :</strong> ${escapeHtml(telephone || "—")}</p>
        <p style="margin:0 0 8px;"><strong>Agence :</strong> ${escapeHtml(agence)}</p>
        <p style="margin:0 0 8px;"><strong>Objet :</strong> ${escapeHtml(objet)}</p>
        <p style="margin:14px 0 6px;"><strong>Description :</strong></p>
        <p style="margin:0; white-space:pre-wrap;">${escapeHtml(message)}</p>
        <hr style="margin:18px 0; border:none; border-top:1px solid #e5e7eb;" />
        <p style="margin:0; font-size:12px; color:#6b7280;">
          Réclamation envoyée depuis le site autoecoledubard.re.
        </p>
      </div>
    `;

    await resend.emails.send({
      from: `Auto-école Dubard <${CONTACT_FROM_EMAIL}>`,
      to: [toEmail],
      subject,
      html,
      replyTo: email,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Erreur API /api/reclamation :", error);
    return NextResponse.json(
      { ok: false, error: "Erreur interne serveur." },
      { status: 500 }
    );
  }
}
