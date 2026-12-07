import { Mail } from "lucide-react";
import { Section } from "@/components/ui/section";
import { ButtonAnchor } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { ResumeActions } from "@/components/ui/resume-actions";
import { contact, site } from "@/content/site";

export function Contact() {
  const [user, domain] = site.email.split("@");
  return (
    <Section id="contact" title="Contact">
      <h3 className="max-w-[20ch] font-display text-3xl font-medium tracking-[-0.03em] text-text">
        {contact.headline}
      </h3>
      <p className="mt-5 max-w-[52ch] text-muted">{contact.body}</p>
      <a
        href={`mailto:${site.email}`}
        className="mt-8 inline-flex max-w-full items-center gap-3 font-display text-lg sm:text-xl text-text underline decoration-line underline-offset-8 transition-colors duration-150 hover:decoration-signal"
      >
        <Mail aria-hidden="true" className="size-5 shrink-0" />
        <span>
          {user}
          <wbr />@{domain}
        </span>
      </a>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <ButtonAnchor href={site.links.linkedin}>
          <LinkedInIcon />
          LinkedIn
        </ButtonAnchor>
        <ButtonAnchor href={site.links.github}>
          <GitHubIcon />
          GitHub
        </ButtonAnchor>
        <span className="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
        <ResumeActions compact />
      </div>
    </Section>
  );
}
