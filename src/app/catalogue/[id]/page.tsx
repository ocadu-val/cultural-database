import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRightIcon, ChevronRightIcon } from "lucide-react";

import { SectionNav, SectionNavMobile, type NavSection } from "@/components/catalogue/section-nav";
import { Field } from "@/components/content/field";
import { Section, SectionBody, SectionTitle } from "@/components/content/section";
import Badges from "@/components/metadata/badges";
import Contact from "@/components/metadata/contact";
import CulturalDomain from "@/components/metadata/cultura-domain";
import DataFormat from "@/components/metadata/data-format";
import DataType from "@/components/metadata/data-type";
import Language from "@/components/metadata/language";
import Ownership from "@/components/metadata/ownership";
import RelatedDomain from "@/components/metadata/related-domain";
import TransversalDomain from "@/components/metadata/transversal-domain";
import { Dash, LinkValue, ListValue, TextValue, YesNo } from "@/components/metadata/value";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getMetadataBase } from "@/server/queries/getMetadataBase";

const SECTIONS: NavSection[] = [
  { id: "content", label: "Content" },
  { id: "ownership", label: "Ownership" },
  { id: "provenance", label: "Provenance" },
  { id: "temporal", label: "Temporal / Geospatial" },
  { id: "contact", label: "Contact" },
  { id: "access", label: "Access & license" },
];

const getEntry = cache(getMetadataBase);

function Coverage({ validFrom, validTo }: { validFrom: number | null; validTo: number | null }) {
  if (!validFrom && !validTo) return <Dash />;
  return (
    <span className="tabular-nums">
      {validFrom ?? "…"} – {validTo ?? "present"}
    </span>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = await getEntry(id);

  if (!entry) return { title: "Dataset not found — CCDC" };

  return {
    title: `${entry.name} — CCDC`,
    description: entry.description ?? undefined,
  };
}

export default async function CatalogueResult({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = await getEntry(id);

  if (!entry) notFound();

  return (
    <main className="flex-1 pb-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 py-6 text-sm text-muted-foreground">
          <Link href="/catalogue" className="transition-colors hover:text-foreground">
            Catalogue
          </Link>
          <ChevronRightIcon aria-hidden className="size-3.5 shrink-0" />
          <span className="truncate text-foreground">{entry.name}</span>
        </nav>

        <section className="overflow-hidden rounded-2xl bg-linear-to-br from-muted/70 via-card to-card ring-1 ring-foreground/10">
          <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-10">
            <div className="flex min-w-0 flex-col gap-4">
              <div className="flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Dataset
                <span aria-hidden className="text-muted-foreground/40">
                  /
                </span>
                <span className="font-mono tracking-normal normal-case">{entry.slug}</span>
              </div>

              <h1 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">{entry.name}</h1>

              <div className="flex flex-wrap items-center gap-1.5">
                {entry.orgType && <Badge variant="secondary">{entry.orgType}</Badge>}
                {entry.accessType && (
                  <Badge variant="secondary" className={entry.accessType === "Public" ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400" : ""}>
                    {entry.accessType === "Public" ? "Open access" : "Closed access"}
                  </Badge>
                )}
                {entry.indigenousData && (
                  <Badge variant="secondary" className="bg-amber-500/12 text-amber-700 dark:text-amber-400">
                    Indigenous data
                  </Badge>
                )}
                {entry.provinceCode && (
                  <Badge variant="outline" className="tracking-wide">
                    {entry.provinceCode}
                  </Badge>
                )}
              </div>

              {entry.description && <p className="line-clamp-3 max-w-3xl text-base leading-relaxed text-muted-foreground text-pretty">{entry.description}</p>}

              <dl className="grid gap-x-8 gap-y-4 pt-1 sm:grid-cols-3">
                <Field label="Owner">
                  <TextValue value={entry.owner} />
                </Field>
                <Field label="Location relevance">
                  <ListValue values={entry.locations} />
                </Field>
                <Field label="Coverage">
                  <Coverage validFrom={entry.validFrom} validTo={entry.validTo} />
                </Field>
              </dl>

              {entry.url && (
                <Button nativeButton={false} size="lg" className="mt-2 w-fit" render={<a href={entry.url} target="_blank" rel="noopener noreferrer" />}>
                  Open dataset
                  <ArrowUpRightIcon />
                </Button>
              )}
            </div>

            <div className="border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <Badges slug={id} />
            </div>
          </div>
        </section>

        <div className="mt-8">
          <SectionNavMobile sections={SECTIONS} />

          <div className="flex items-start gap-8">
            <SectionNav sections={SECTIONS} datasetUrl={entry.url} />

            <div className="flex min-w-0 flex-1 flex-col gap-8">
              <Section id="content">
                <SectionTitle>Content</SectionTitle>
                <SectionBody>
                  <Field label="Dataset name">
                    <TextValue value={entry.name} />
                  </Field>
                  <Field label="Identifier">
                    <span className="font-mono">{entry.slug}</span>
                  </Field>
                  <Field label="Description" wide>
                    <TextValue value={entry.description} />
                  </Field>
                  <Field label="Themes">
                    <ListValue values={entry.themes} />
                  </Field>
                  <CulturalDomain id={entry.id} />
                  <TransversalDomain id={entry.id} />
                  <RelatedDomain id={entry.id} />
                  <Language id={entry.id} />
                  <DataType id={entry.id} />
                  <DataFormat id={entry.id} />
                  <Field label="Indigenous data">
                    <YesNo value={entry.indigenousData} notable />
                  </Field>
                  <Field label="Indigenous communities">
                    <ListValue values={entry.indigenousCommunities} />
                  </Field>
                  <Field label="Individualized data">
                    <YesNo value={entry.individualizedData} />
                  </Field>
                  <Field label="Identifiable individuals">
                    <YesNo value={entry.identifiableIndividuals} notable />
                  </Field>
                </SectionBody>
              </Section>

              <Section id="ownership">
                <SectionTitle>Ownership</SectionTitle>
                <SectionBody>
                  <Ownership slug={id} />
                </SectionBody>
              </Section>

              <Section id="provenance">
                <SectionTitle>Provenance</SectionTitle>
                <SectionBody>
                  <Field label="Creation date">
                    <TextValue value={entry.datasetCreatedAt?.toLocaleDateString()} />
                  </Field>
                  <Field label="Last updated">
                    <TextValue value={entry.datasetUpdatedAt?.toLocaleDateString()} />
                  </Field>
                </SectionBody>
              </Section>

              <Section id="temporal">
                <SectionTitle>Temporal / Geospatial</SectionTitle>
                <SectionBody>
                  <Field label="Location relevance">
                    <ListValue values={entry.locations} />
                  </Field>
                  <Field label="Valid from">
                    <TextValue value={entry.validFrom} />
                  </Field>
                  <Field label="Valid to">
                    <TextValue value={entry.validTo} />
                  </Field>
                </SectionBody>
              </Section>

              <Section id="contact">
                <SectionTitle>Contact</SectionTitle>
                <SectionBody>
                  <Contact slug={id} />
                  <Field label="Maintenance">
                    <TextValue value={entry.admin} />
                  </Field>
                </SectionBody>
              </Section>

              <Section id="access">
                <SectionTitle>Access &amp; license</SectionTitle>
                <SectionBody>
                  <Field label="Access type">
                    <TextValue value={entry.accessType} />
                  </Field>
                  <Field label="License">
                    <TextValue value={entry.license} />
                  </Field>
                  <Field label="Limits of use" wide>
                    <TextValue value={entry.usageLimit} />
                  </Field>
                  <Field label="Dataset URL">
                    <LinkValue href={entry.url} />
                  </Field>
                  <Field label="User guide URL">
                    <LinkValue href={entry.usageUrl} />
                  </Field>
                </SectionBody>
              </Section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
