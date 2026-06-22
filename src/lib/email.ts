import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendMail(subject: string, html: string, replyTo?: string) {
  if (!resend) {
    console.info("Email skipped in local/dev mode:", subject);
    return;
  }

  await resend.emails.send({
    from: `Chunky Gems <${process.env.SHOP_EMAIL}>`,
    to: process.env.SHOP_EMAIL!,
    replyTo,
    subject,
    html
  });
}
