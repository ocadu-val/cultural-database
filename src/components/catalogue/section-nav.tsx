"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, LayoutListIcon } from "lucide-react";

import { BackButton } from "@/components/common/back-button";
import { cn } from "@/lib/utils";

export type NavSection = { id: string; label: string };

function useActiveSection(sections: NavSection[]) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const targets = sections.map((section) => document.getElementById(section.id)).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const topmost = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          .at(0);

        if (topmost) setActive(topmost.target.id);
      },
      { rootMargin: "-88px 0px -55% 0px" },
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [sections]);

  return active;
}

export function SectionNav({ sections, datasetUrl }: { sections: NavSection[]; datasetUrl?: string | null }) {
  const active = useActiveSection(sections);

  return (
    <div className="sticky top-6 hidden w-60 shrink-0 lg:block">
      <div className="rounded-2xl bg-card p-3 ring-1 ring-foreground/10">
        <div className="flex items-center gap-2 pb-2 pl-1">
          <BackButton className="size-7" />
          <span className="flex items-center gap-1.5 text-[0.6875rem] font-semibold tracking-[0.09em] text-muted-foreground uppercase">
            <LayoutListIcon className="size-3.5" />
            On this page
          </span>
        </div>

        <nav aria-label="Page sections" className="flex flex-col">
          {sections.map((section) => {
            const isActive = section.id === active;

            return (
              <Link
                key={section.id}
                href={`#${section.id}`}
                replace
                scroll
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative rounded-lg py-2 pr-2.5 pl-4 text-sm transition-colors",
                  isActive ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 left-1 h-4 w-0.5 -translate-y-1/2 rounded-full bg-foreground transition-opacity",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
                {section.label}
              </Link>
            );
          })}
        </nav>

        {datasetUrl && (
          <a
            href={datasetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center gap-1.5 border-t px-2.5 pt-3 pb-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Open dataset
            <ArrowUpRightIcon className="size-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export function SectionNavMobile({ sections }: { sections: NavSection[] }) {
  const active = useActiveSection(sections);

  return (
    <div className="sticky top-0 z-20 -mx-4 mb-6 border-b bg-background/85 px-4 py-2 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
      <div className="flex items-center gap-2">
        <BackButton className="size-8 shrink-0" />
        <nav aria-label="Page sections" className="flex flex-1 gap-1.5 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((section) => {
            const isActive = section.id === active;

            return (
              <Link
                key={section.id}
                href={`#${section.id}`}
                replace
                scroll
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                  isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
              >
                {section.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
