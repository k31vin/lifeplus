import nodemailer from "nodemailer";

type EnquiryMail = {
  kind: "Quotation" | "Registration" | "Enquiry";
  reference: string;
  replyTo: string;
  lines: string[];
};

export async function sendEnquiryEmail(mail: EnquiryMail) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    console.error("Enquiry email skipped: SMTP_HOST, SMTP_USER, and SMTP_PASS are not set.");
    return false;
  }

  const port = Number(process.env.SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM ?? user,
    to: process.env.ENQUIRY_TO ?? "info@lifeplus.co.ke",
    replyTo: mail.replyTo,
    subject: `${mail.kind} ${mail.reference} from the website`,
    text: [`Reference: ${mail.reference}`, ...mail.lines].join("\n"),
  });
  return true;
}
