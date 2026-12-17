"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search } from "lucide-react";

export const HomeSearch = () => {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/catalogue?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/catalogue");
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto mb-0">
      <form onSubmit={handleSearch} className="w-full">
        <div className="flex w-full items-center gap-2">
          <Input type="text" placeholder="Search datasets" value={query} onChange={(e) => setQuery(e.target.value)} className="p-5 text-lg" />
          <Button type="submit" variant="default" size="lg">
            <Search /> Search
          </Button>
        </div>
      </form>
    </div>
  );
};
