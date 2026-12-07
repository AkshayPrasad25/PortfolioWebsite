import { site } from "@/content/site";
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
            <a className="inline-block py-3 hover:text-text sm:py-1" href={`mailto:${site.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="inline-block py-3 hover:text-text sm:py-1" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="inline-block py-3 hover:text-text sm:py-1" href={site.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
