import { Resend } from "resend";

let resend: Resend | null = null;

function getResendClient(): Resend {
  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  url?: string;
}

export async function sendEmail({ to, subject, html, url }: SendEmailOptions) {
  if (process.env.NODE_ENV !== "production") {
    console.log(`\n[DEV EMAIL] To: ${to}`);
    console.log(`[DEV EMAIL] Subject: ${subject}`);
    if (url) console.log(`[DEV EMAIL] Link: ${url}`);
    console.log(`[DEV EMAIL] Body: ${html}\n`);
    return { success: true };
  }

  if (!process.env.RESEND_API_KEY) {
    console.log(`\n[DEV EMAIL] To: ${to}`);
    console.log(`[DEV EMAIL] Subject: ${subject}`);
    if (url) console.log(`[DEV EMAIL] Link: ${url}`);
    console.log(`[DEV EMAIL] Body: ${html}\n`);
    return { success: true };
  }

  try {
    await getResendClient().emails.send({
      from: "AI Agency OS <onboarding@resend.dev>",
      to,
      subject,
      html,
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error: "Failed to send email" };
  }
}
