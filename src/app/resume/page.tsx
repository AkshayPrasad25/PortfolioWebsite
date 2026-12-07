import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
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

export default function ResumePage() {
  return (
    <Container className="py-16">
      <Link
        href="/"
        className="-my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-muted transition-colors duration-150 hover:text-text"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Home
      </Link>
      <h1 className="mt-10 font-display text-title font-medium tracking-[-0.04em] text-text">Resume</h1>
      <p className="mt-3 text-muted">
        {site.name}, {site.role}
      </p>
      <div className="mt-8 hidden sm:block">
        <PdfLinks />
      </div>
      <div className="mt-10 flex flex-col items-start gap-5 sm:hidden">
        <p className="text-muted">Open the PDF to read it on your phone.</p>
        <PdfLinks />
      </div>
      <object
        data={site.resume.file}
        type="application/pdf"
        aria-label={`Resume of ${site.name}, PDF`}
        title={`Resume of ${site.name}`}
        className="mt-10 hidden h-[80vh] w-full rounded-[4px] border border-line bg-surface sm:block"
      >
        <Fallback />
      </object>
    </Container>
  );
}
