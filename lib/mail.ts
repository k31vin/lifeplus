import { lookup } from "node:dns/promises";
import nodemailer from "nodemailer";

type EnquiryMail = {
  kind: "Quotation" | "Registration" | "Enquiry";
  reference: string;
  replyTo: string;
  lines: string[];
};

function env(name: string) {
  const value = process.env[name];
  if (!value) return "";
  return value.trim().replace(/^['"]|['"]$/g, "");
}

function errorText(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

function isCertificateError(error: unknown) {
  return /certificate|self signed|altnames|unable to verify/i.test(errorText(error));
}

function isFastConnectionError(error: unknown) {
  return /econnrefused|wrong version number|ssl|tls|handshake|ehlo|greeting/i.test(errorText(error));
}

async function ipv4Host(host: string) {
  try {
    const resolved = await lookup(host, { family: 4 });
    return resolved.address;
  } catch {
    return host;
  }
}

async function deliver(input: {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
  to: string;
  mail: EnquiryMail;
  rejectUnauthorized: boolean;
}) {
  const secure = input.port === 465;
  const transporter = nodemailer.createTransport({
    host: await ipv4Host(input.host),
    port: input.port,
    secure,
    requireTLS: !secure,
    auth: { user: input.user, pass: input.pass },
    name: "lifeplus.co.ke",
    connectionTimeout: 7000,
    greetingTimeout: 7000,
    socketTimeout: 10000,
    tls: {
      servername: input.host,
      rejectUnauthorized: input.rejectUnauthorized,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Life Plus website" <${input.from}>`,
      to: input.to,
      replyTo: input.mail.replyTo,
      envelope: { from: input.user, to: input.to },
      subject: `${input.mail.kind} ${input.mail.reference} from the website`,
      text: [`Reference: ${input.mail.reference}`, ...input.mail.lines].join("\n"),
    });
  } finally {
    transporter.close();
  }
}

export async function sendEnquiryEmail(mail: EnquiryMail) {
  const host = env("SMTP_HOST");
  const user = env("SMTP_USER");
  const pass = process.env.SMTP_PASS?.trim() ?? "";
  if (!host || !user || !pass) {
    console.error("Enquiry email skipped: set SMTP_HOST, SMTP_USER, and SMTP_PASS on the server.");
    return false;
  }

  const from = env("SMTP_FROM").includes("@") ? env("SMTP_FROM") : user;
  const to = env("ENQUIRY_TO").includes("@") ? env("ENQUIRY_TO") : "info@lifeplus.co.ke";
  const configured = Number(env("SMTP_PORT") || "465");
  const firstPort = Number.isInteger(configured) && configured > 0 ? configured : 465;
  const ports = [firstPort];
  const alternate = firstPort === 465 ? 587 : 465;
  if (!ports.includes(alternate)) ports.push(alternate);

  let lastError: unknown;
  for (const port of ports) {
    try {
      await deliver({ host, port, user, pass, from, to, mail, rejectUnauthorized: true });
      return true;
    } catch (error) {
      lastError = error;
      if (isCertificateError(error)) {
        try {
          await deliver({ host, port, user, pass, from, to, mail, rejectUnauthorized: false });
          return true;
        } catch (retryError) {
          lastError = retryError;
        }
      }
      console.error(`Enquiry email failed on ${host}:${port}: ${errorText(lastError)}`);
      if (!isFastConnectionError(lastError) && !isCertificateError(error)) break;
    }
  }

  return false;
}
