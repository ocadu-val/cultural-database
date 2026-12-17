"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Repeat2 } from "lucide-react";
import type { SearchSettings } from "@/actions/admin/get-search-settings";
import { normalizeInitialSettings } from "./helpers";
import { SearchableAttributesCard } from "./searchable-card";
import { FilterableAttributesCard } from "./filterable-card";
import { SortableAttributesCard } from "./sortable-card";
import { RankingRulesCard } from "./ranking-rules-card";
import { StopWordsCard } from "./stop-words-card";
import { TypoToleranceCard } from "./typo-tolerance-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function SearchSettingsForm({ initialSettings }: { initialSettings: SearchSettings }) {
  const normalized = useMemo(() => normalizeInitialSettings(initialSettings), [initialSettings]);

  const synonymCount = Object.keys(normalized.synonyms).length;
  const dictionaryCount = normalized.dictionary.length;

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          <SearchableAttributesCard initialValue={normalized.searchable} />
          <FilterableAttributesCard initialValue={normalized.filterable} />
        </div>
        <div className="flex flex-col gap-4">
          <RankingRulesCard initialValue={normalized.rankingRules} />
          <SortableAttributesCard initialValue={normalized.sortable} />
          <StopWordsCard initialValue={normalized.stopWords} />
          <TypoToleranceCard initialValue={normalized.typo} />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <Repeat2 className="h-4 w-4 text-teal-500 dark:text-teal-400 shrink-0" />
              <CardTitle className="text-base">Synonyms</CardTitle>
            </div>
            <CardDescription className="text-xs">Map words to their synonyms. Searches for one word will also match its synonyms.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {synonymCount === 0 ? "No synonyms configured." : `${synonymCount} ${synonymCount === 1 ? "entry" : "entries"} configured.`}
            </p>
            <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/search/synonyms" />}>
              Manage Synonyms
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-indigo-500 dark:text-indigo-400 shrink-0" />
              <CardTitle className="text-base">Dictionary</CardTitle>
            </div>
            <CardDescription className="text-xs">
              Custom words recognized as single tokens during indexing (e.g. compound words, technical terms).
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {dictionaryCount === 0 ? "No dictionary words configured." : `${dictionaryCount} ${dictionaryCount === 1 ? "word" : "words"} configured.`}
            </p>
            <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/search/dictionary" />}>
              Manage Dictionary
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
