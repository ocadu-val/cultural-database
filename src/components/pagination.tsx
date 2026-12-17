"use client";

import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { usePageQueryParam } from "@/hooks/page";
import { useLimitQueryParam } from "@/hooks/limit";
import { Button } from "@/components/ui/button";
import {
  Pagination as PaginationRoot,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";

type PageItem = number | "ellipsis";

function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const items: PageItem[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) items.push("ellipsis");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < total - 1) items.push("ellipsis");
  items.push(total);

  return items;
}

export const Pagination: React.FC<{ total: number }> = ({ total }) => {
  const { page, setPage } = usePageQueryParam();
  const { limit } = useLimitQueryParam();
  const totalPages = Math.max(1, Math.ceil((total ?? 0) / limit));

  if (totalPages <= 1) return null;

  const currentPage = Math.min(page, totalPages);

  return (
    <PaginationRoot className="mx-0 w-auto justify-end">
      <PaginationContent>
        <PaginationItem>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage <= 1}
            aria-label="Go to previous page"
            className="rtl:rotate-180"
          >
            <ChevronLeftIcon />
          </Button>
        </PaginationItem>

        {getPageItems(currentPage, totalPages).map((item, index) =>
          item === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <Button
                variant={item === currentPage ? "default" : "ghost"}
                size="icon"
                onClick={() => setPage(item)}
                aria-label={`Go to page ${item}`}
                aria-current={item === currentPage ? "page" : undefined}
                className="tabular-nums"
              >
                {item}
              </Button>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Go to next page"
            className="rtl:rotate-180"
          >
            <ChevronRightIcon />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </PaginationRoot>
  );
};
