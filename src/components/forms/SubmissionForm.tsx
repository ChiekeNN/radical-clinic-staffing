import { siteConfig } from "@/content/siteConfig";

type Copy = {
  consentLabel: string;
  successTitle: string;
  successBody: string;
  expertiseOptions?: readonly string[];
};

// Until a delivery service is configured, direct visitors to email instead of
// accepting information that cannot be delivered or stored.
export function SubmissionForm({ variant }: {
  variant: "contact" | "candidate";
  copy: Copy;
  compact?: boolean;
}) {
  return (
    <div className="rounded-3xl border border-mist bg-white/80 p-7 md:p-9">
      <h3 className="text-2xl text-petri-950">Get in touch by email</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-cool">
        {variant === "candidate"
          ? "Candidate registration is temporarily unavailable online. Email us directly to introduce yourself and attach your CV."
          : "Online enquiries are temporarily unavailable. Please email us directly and we’ll be in touch."}
      </p>
      <a href={siteConfig.contact.emailHref} className="mt-5 inline-block break-all font-semibold text-petri-800 underline underline-offset-4 hover:text-magenta-deep">
        {siteConfig.contact.email}
      </a>
    </div>
  );
}
