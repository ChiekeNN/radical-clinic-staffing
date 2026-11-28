import { siteConfig } from "@/content/siteConfig";

type Mail = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
};

const FROM = `${siteConfig.name} <notifications@radicalclinicstaffing.com>`;

/**
 * Sends via the Resend REST API when RESEND_API_KEY is present.
 * Without a key (local dev / preview) the message is logged and reported as
 * "skipped" so the calling route can still succeed and store the record.
 */
export async function sendMail(
  mail: Mail,
): Promise<{ delivered: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info(`[mail:skipped] ${mail.subject} → ${mail.to}`);
    return { delivered: false, reason: "RESEND_API_KEY not configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? FROM,
        to: [mail.to],
        subject: mail.subject,
        html: mail.html,
        reply_to: mail.replyTo,
      }),
    });
    if (!res.ok) {
      const detail = await res.text();
      console.error(`[mail:error] ${res.status} ${detail}`);
      return { delivered: false, reason: `Resend responded ${res.status}` };
    }
    return { delivered: true };
  } catch (error) {
    console.error("[mail:error]", error);
    return { delivered: false, reason: "Network error contacting Resend" };
  }
}

const shell = (title: string, rows: [string, string][], intro?: string) => `
<div style="font-family:'IBM Plex Sans',Helvetica,Arial,sans-serif;background:#f4f1e8;padding:32px">
  <div style="max-width:600px;margin:0 auto;background:#fffdf7;border-radius:18px;overflow:hidden;border:1px solid #e7e2d4">
    <div style="background:#063b37;padding:24px 28px">
      <p style="margin:0;color:#c8f531;font-size:11px;letter-spacing:.22em;text-transform:uppercase">${siteConfig.name}</p>
      <h1 style="margin:8px 0 0;color:#fffdf7;font-size:22px;line-height:1.25">${title}</h1>
    </div>
    <div style="padding:24px 28px;color:#06110f">
      ${intro ? `<p style="margin:0 0 18px;line-height:1.6">${intro}</p>` : ""}
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([k, v]) => `<tr>
              <td style="padding:9px 0;color:#4d5f5c;width:38%;vertical-align:top">${k}</td>
              <td style="padding:9px 0;color:#06110f;font-weight:600;line-height:1.5">${v}</td>
            </tr>`,
          )
          .join("")}
      </table>
    </div>
    <div style="padding:18px 28px;background:#f4f1e8;color:#4d5f5c;font-size:12px;line-height:1.6">
      ${siteConfig.contact.office.line1}, ${siteConfig.contact.office.line2}<br/>
      ${siteConfig.contact.phone} · ${siteConfig.contact.hours}
    </div>
  </div>
</div>`;

export const teamEmail = () =>
  process.env.NOTIFY_EMAIL ?? siteConfig.contact.email;

export function contactTeamTemplate(input: {
  name: string;
  email: string;
  phone?: string;
  audience: string;
  message: string;
  cvFileName?: string;
}) {
  return {
    subject: `New enquiry — ${input.name} (${input.audience === "startup" ? "Start-up" : "Candidate"})`,
    html: shell(
      "New enquiry from the website",
      [
        ["Name", input.name],
        ["Email", input.email],
        ["Phone", input.phone || "—"],
        ["I am a", input.audience === "startup" ? "Start-up" : "Candidate"],
        ["CV", input.cvFileName || "Not attached"],
        ["Message", input.message.replace(/\n/g, "<br/>")],
      ],
      "Reply directly to this email to reach them.",
    ),
  };
}

export function contactAutoReplyTemplate(name: string) {
  return {
    subject: "We got it — and a human is reading it",
    html: shell(
      `Thanks, ${name.split(" ")[0]}.`,
      [
        ["What happens next", "A recruiter who knows your field reads this personally."],
        ["When", "Within one working day, usually sooner."],
        ["Meanwhile", "No job boards were harmed. We don't use them."],
      ],
      "We've logged your message and routed it to the right person. If it's urgent, call us on " +
        siteConfig.contact.phone +
        " (" +
        siteConfig.contact.hours +
        ").",
    ),
  };
}

export function candidateTeamTemplate(input: {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  expertise: string;
  cvFileName?: string;
}) {
  return {
    subject: `New candidate registration — ${input.name}`,
    html: shell(
      "New candidate joined the network",
      [
        ["Name", input.name],
        ["Email", input.email],
        ["Phone", input.phone],
        ["LinkedIn", input.linkedin],
        ["Expertise", input.expertise],
        ["CV", input.cvFileName || "Not attached"],
        ["Consent", "Given"],
      ],
      "Review and match against live searches.",
    ),
  };
}

export function candidateAutoReplyTemplate(name: string) {
  return {
    subject: "You're in the Radical network",
    html: shell(
      `Welcome, ${name.split(" ")[0]}.`,
      [
        ["Your details", "Stored securely, shared with nobody without your written yes."],
        ["Next", "We'll only call about roles that genuinely fit."],
        ["Always", "One recruiter, start to finish. No handoffs."],
      ],
      "Thanks for trusting us with your next move. We take that seriously — and we'll never blast your CV across twelve companies.",
    ),
  };
}