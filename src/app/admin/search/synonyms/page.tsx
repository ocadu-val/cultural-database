import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SynonymsCard } from "@/components/admin/search-settings/synonyms-card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Synonyms — Search Settings — Admin",
};

export default async function SynonymsPage() {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    redirect("/admin/sign-in");
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin/search" />}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Search Settings
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Synonyms</h1>
          <p className="text-gray-500 dark:text-gray-400">Map words to their synonyms. Searches for one word will also match its synonyms.</p>
        </div>

        <SynonymsCard />
      </div>
    </main>
  );
}
