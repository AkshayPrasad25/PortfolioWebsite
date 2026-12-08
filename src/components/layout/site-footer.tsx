import { site } from "@/content/site";
import { TraceLine } from "@/components/motion";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name}, {site.location}
        </p>
        <ul className="-my-3 flex gap-6 sm:my-0">
          <li>
            <a className="trace-host inline-block py-3 hover:text-text sm:py-1" href={`mailto:${site.email}`}>
              Email
              <TraceLine className="[--trace-offset:0.55rem] sm:[--trace-offset:-2px]" />
            </a>
          </li>
          <li>
            <a className="trace-host inline-block py-3 hover:text-text sm:py-1" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
              <TraceLine className="[--trace-offset:0.55rem] sm:[--trace-offset:-2px]" />
            </a>
          </li>
          <li>
            <a className="trace-host inline-block py-3 hover:text-text sm:py-1" href={site.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
              <TraceLine className="[--trace-offset:0.55rem] sm:[--trace-offset:-2px]" />
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
