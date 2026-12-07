import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="pt-24 pb-32">
      <h1 className="font-display text-3xl font-medium tracking-[-0.03em] text-text">Project not found</h1>
      <p className="mt-4 max-w-[52ch] text-muted">There is no project at this address.</p>
      <div className="mt-8">
        <ButtonLink href="/#work">All work</ButtonLink>
      </div>
    </Container>
  );
}
