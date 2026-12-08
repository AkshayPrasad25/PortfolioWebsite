import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { NAV_BACK, PageTransition } from "@/components/motion";
import { ButtonAnchor } from "@/components/ui/button";
import { site } from "@/content/site";
import { baseOpenGraph, defaultOgImage } from "@/lib/seo";

const resumeTitle = `Resume of ${site.name}`;
const resumeDescription = `Resume of ${site.name}, ${site.role} at ${site.employer}.`;

export const metadata: Metadata = {
  title: "Resume",
  description: resumeDescription,
  alternates: { canonical: site.resume.page },
  openGraph: {
    ...baseOpenGraph,
    type: "profile",
    url: site.resume.page,
    title: resumeTitle,
    description: resumeDescription,
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: resumeTitle, description: resumeDescription },
};

function PdfLinks() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ButtonAnchor href={site.resume.file} target="_blank" rel="noopener noreferrer">
        <ExternalLink aria-hidden="true" />
        Open PDF in a new tab
      </ButtonAnchor>
      <ButtonAnchor href={site.resume.file} download={site.resume.downloadName}>
        <Download aria-hidden="true" />
        Download resume
      </ButtonAnchor>
    </div>
  );
}

function Fallback() {
  return (
    <div className="flex h-full flex-col items-start justify-center gap-5 rounded-[4px] border border-line bg-surface p-6">
      <p className="max-w-[40ch] text-muted">The PDF can&apos;t be shown inside this page on your device or browser.</p>
      <PdfLinks />
    </div>
  );
}

/** File name and size line, shared by the desktop title bar and the mobile card. */
function FileMeta() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <FileText aria-hidden="true" className="size-5 shrink-0 text-signal" />
      <div className="min-w-0">
        <p className="truncate font-mono text-sm text-text">{site.resume.downloadName}</p>
        <p className="text-xs text-muted">1 page, PDF</p>
      </div>
    </div>
  );
}

export default function ResumePage() {
  return (
    <PageTransition>
      <Container className="py-16">
        <Link
          href="/"
          transitionTypes={NAV_BACK}
          className="group -my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-muted transition-colors duration-150 hover:text-text"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-(--dur-quick) ease-(--ease-out-expo) group-hover:-translate-x-0.5"
          />
          Home
        </Link>
        <h1 className="mt-10 font-display text-title font-medium tracking-[-0.04em] text-text">Resume</h1>
        <p className="mt-3 text-muted">
          {site.name}, {site.role}
        </p>

        {/* Phones: the PDF can't be framed, so the file gets a card with both actions. */}
        <div className="mt-10 flex flex-col gap-6 rounded-[4px] border border-line bg-surface p-5 sm:hidden">
          <FileMeta />
          <PdfLinks />
        </div>

        {/* Desktop: Chrome's own viewer sits inside a panel with a title bar, so it reads as intentional. */}
        <div className="mt-10 hidden overflow-hidden rounded-[4px] border border-line bg-surface sm:block">
          <div className="flex items-center justify-between gap-6 border-b border-line px-5 py-3">
            <FileMeta />
            <PdfLinks />
          </div>
          <object
            data={site.resume.file}
            type="application/pdf"
            aria-label={`Resume of ${site.name}, PDF`}
            title={`Resume of ${site.name}`}
            className="block h-[80vh] w-full bg-surface"
          >
            <Fallback />
          </object>
        </div>
      </Container>
    </PageTransition>
  );
}
