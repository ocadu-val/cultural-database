import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AdminPaginationProps {
  currentPage: number;
  totalPages: number;
  searchParams: Record<string, string | string[] | undefined>;
}

function getPageNumbers(current: number, total: number): number[] {
  if (total <= 0) return [1];

  if (total <= 3) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current === 1) return [1, 2, 3];
  if (current === total) return [total - 2, total - 1, total];
  return [current - 1, current, current + 1];
}

export function AdminPagination({ currentPage, totalPages, searchParams }: AdminPaginationProps) {
  const createUrl = (page: number) => {
    const params = new URLSearchParams();

    // Preserve existing search params
    Object.entries(searchParams).forEach(([key, value]) => {
      if (key !== "page") {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, v));
        } else if (value) {
          params.set(key, value);
        }
      }
    });

    params.set("page", String(page));
    return `?${params.toString()}`;
  };

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-end gap-2 py-4">
      <Link href={createUrl(currentPage - 1)}>
        <Button variant="outline" size="sm" disabled={currentPage === 1} className="h-8 w-8 p-0">
          <ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Previous page</span>
        </Button>
      </Link>

      {pageNumbers.map((num) => (
        <Link key={num} href={createUrl(num)}>
          {num === currentPage ? (
            <Button variant="default" size="sm" className="h-8 w-8 p-0" disabled>
              {num}
            </Button>
          ) : (
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              {num}
            </Button>
          )}
        </Link>
      ))}

      <Link href={createUrl(currentPage + 1)}>
        <Button variant="outline" size="sm" disabled={currentPage >= totalPages} className="h-8 w-8 p-0">
          <ChevronRight className="h-4 w-4" />
          <span className="sr-only">Next page</span>
        </Button>
      </Link>
    </div>
  );
}
