import { render } from "@react-email/render";
import nodemailer from "nodemailer";
import type { ReactElement } from "react";

/**
 * Sends a form message to our own inbox over SMTP. SMTP_USER and SMTP_PASS are a mailbox and its app password;
 * SMTP_FROM may be an alias of that mailbox. Host and port default to Google Workspace.
 */
export async function sendFormMail(mail: {
  subject: string;
  replyTo: string;
  react: ReactElement;
}): Promise<{ error: string | null }> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return { error: "SMTP_USER/SMTP_PASS is not set" };

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  await transport.sendMail({
    from: { name: "Ilyas Solutions Kontakt", address: process.env.SMTP_FROM || user },
    to: process.env.CONTACT_EMAIL || "post@ilyassolutions.no",
    replyTo: mail.replyTo,
    subject: mail.subject.replace(/[\r\n]+/g, " "),
    html: await render(mail.react),
    text: await render(mail.react, { plainText: true }),
  });
  return { error: null };
}
