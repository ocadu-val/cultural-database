import Link from "next/link";
import { MetadataTable } from "@/components/admin/metadata-table";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getAllMetadata } from "@/actions/admin/get-all-metadata";
import { deleteMetadata } from "@/actions/admin/delete-metadata";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function MetadataPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    q?: string;
  }>;
}) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    redirect("/admin/sign-in");
  }

  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const limit = parseInt(params.limit || "20", 10);
  const search = params.q;

  const result = await getAllMetadata({
    page,
    limit,
    search,
  });

  const handleDelete = async (id: number) => {
    "use server";
    await deleteMetadata(id);
  };

  return (
    <main className="min-h-screen p-8">
      <div className="w-full mx-auto">
        <div className="mb-6">
          <Link href="/admin">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        <MetadataTable
          data={result.entries}
          total={result.total}
          currentPage={result.page}
          totalPages={result.totalPages}
          limit={result.limit}
          searchParams={params}
          onDelete={handleDelete}
          tableName="Metadata"
          tableDescription="Manage metadata entries (datasets/catalogues) in the database"
        />
      </div>
    </main>
  );
}
