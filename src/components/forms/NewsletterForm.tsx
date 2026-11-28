import { siteConfig } from "@/content/siteConfig";

export function NewsletterForm() {
  return (
    <div className="w-full max-w-sm">
      <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-petri-300">The Monthly Aliquot</p>
      <p className="text-[0.85rem] leading-relaxed text-petri-200/80">
        Online sign-up is temporarily unavailable. To enquire about the newsletter, <a href={siteConfig.contact.emailHref} className="text-lime-acid underline underline-offset-4">email us</a>.
      </p>
    </div>
  );
}
