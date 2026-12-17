"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WarningBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div role="region" aria-label="Service sunset notice" className="px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-start sm:items-center justify-between gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/12 p-4 text-sm text-emerald-950">
        <div className="flex items-start sm:items-center">
          <p className="font-medium leading-relaxed">
            <span className="font-semibold">Notice:</span>{" "}
            The CCDC datasets are now externally available{" "}
            <a
              href="https://ocaduniversity.sharepoint.com/:u:/t/Team_SynapseCOCADUCollaboration/IQBS5ZIJOrTJRoKJKZdov-l-Adh0LI1eOfXdCtI5jKhsdCI?e=DTYib8"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2 hover:text-emerald-700"
            >
              here
            </a>
            . We seek partnerships and funding to continue further work.
            Please contact us{" "}
            <a
              href="mailto:sdiamond@ocadu.ca"
              className="font-semibold underline underline-offset-2 hover:text-emerald-700"
            >
              via email
            </a>
            .
          </p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss warning banner"
          className="size-8 shrink-0 text-emerald-950 hover:bg-emerald-500/20 hover:text-emerald-950"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}