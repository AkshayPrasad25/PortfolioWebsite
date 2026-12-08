import { Download, FileText } from "lucide-react";
import { site } from "@/content/site";
import { ButtonAnchor, ButtonLink } from "./button";

/** View opens the /resume page; Download saves the PDF directly. */
export function ResumeActions({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ButtonLink href={site.resume.page} variant={compact ? "quiet" : "secondary"}>
        <FileText aria-hidden="true" />
        View resume
      </ButtonLink>
      <ButtonAnchor href={site.resume.file} download={site.resume.downloadName} variant={compact ? "quiet" : "secondary"}>
        <Download aria-hidden="true" />
        Download resume
      </ButtonAnchor>
    </div>
  );
}
