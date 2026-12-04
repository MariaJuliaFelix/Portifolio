import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Evita que o conteúdo do formulário injete HTML no e-mail. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const messages = {
  pt: {
    invalid: "Requisição inválida.",
    required: "Todos os campos são obrigatórios.",
    tooLong: "Algum campo passou do tamanho máximo.",
    email: "E-mail inválido.",
    unavailable: "Envio de mensagens indisponível no momento.",
    failed: "Erro ao enviar mensagem.",
  },
  en: {
    invalid: "Invalid request.",
    required: "All fields are required.",
    tooLong: "One of the fields is too long.",
    email: "Invalid email address.",
    unavailable: "Messages can't be sent right now.",
    failed: "Failed to send message.",
  },
};

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return badRequest(messages.pt.invalid);
  }

  const { name, email, message, website, lang } = (body ?? {}) as Record<string, unknown>;
  const m = lang === "en" ? messages.en : messages.pt;

  // Honeypot: campo invisível que só bots preenchem. Finge sucesso e descarta.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return badRequest(m.required);
  }

  const fields = { name: name.trim(), email: email.trim(), message: message.trim() };

  if (!fields.name || !fields.email || !fields.message) {
    return badRequest(m.required);
  }
  if (fields.name.length > LIMITS.name || fields.email.length > LIMITS.email || fields.message.length > LIMITS.message) {
    return badRequest(m.tooLong);
  }
  if (!EMAIL_RE.test(fields.email)) {
    return badRequest(m.email);
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("EMAIL_USER/EMAIL_PASS não configurados.");
    return NextResponse.json({ error: m.unavailable }, { status: 500 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });

    // Remove quebras de linha do nome para não quebrar cabeçalhos do e-mail
    const safeHeaderName = fields.name.replace(/[\r\n"<>]/g, " ");

    await transporter.sendMail({
      from: `"Portfólio - ${safeHeaderName}" <${EMAIL_USER}>`,
      to: EMAIL_USER,
      replyTo: fields.email,
      subject: `Contato via Portfólio - ${safeHeaderName}`,
      text: `Nome: ${fields.name}\nE-mail: ${fields.email}\n\n${fields.message}`,
      html: `
        <h3>Nova mensagem do portfólio</h3>
        <p><strong>Nome:</strong> ${escapeHtml(fields.name)}</p>
        <p><strong>E-mail:</strong> ${escapeHtml(fields.email)}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${escapeHtml(fields.message).replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    return NextResponse.json({ error: m.failed }, { status: 500 });
  }
}
