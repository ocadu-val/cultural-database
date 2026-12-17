import Link from "next/link";
import { AdminTable } from "@/components/admin/admin-table";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getAllEntries } from "@/actions/admin/get-all-entries";
import { createEntry } from "@/actions/admin/create-entry";
import { updateEntry } from "@/actions/admin/update-entry";
import { deleteEntry } from "@/actions/admin/delete-entry";
import { mergeEntry } from "@/actions/admin/merge-entry";
import { AdminFormData } from "@/components/admin/admin-form";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function IndigenousCommunityPage({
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

  const result = await getAllEntries("indigenousCommunity", {
    page,
    limit,
    search,
  });

  const handleAdd = async (formData: Omit<AdminFormData, "id">) => {
    "use server";
    await createEntry("indigenousCommunity", formData);
  };

  const handleEdit = async (formData: AdminFormData) => {
    "use server";
    if (!formData.id) throw new Error("ID is required");
    await updateEntry("indigenousCommunity", formData.id, { name: formData.name });
  };

  const handleDelete = async (id: number) => {
    "use server";
    await deleteEntry("indigenousCommunity", id);
  };

  const handleMerge = async (keeperId: number, duplicateId: number) => {
    "use server";
    await mergeEntry("indigenousCommunity", keeperId, duplicateId);
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/admin" />}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>

        <AdminTable
          data={result.entries as { id: number; slug: string; name: string }[]}
          total={result.total}
          currentPage={result.page}
          totalPages={result.totalPages}
          limit={result.limit}
          searchParams={params}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onMerge={handleMerge}
          tableName="Indigenous Community"
          tableDescription="Manage indigenous community options for metadata entries"
          tableType="indigenous_community"
        />
      </div>
    </main>
  );
}
