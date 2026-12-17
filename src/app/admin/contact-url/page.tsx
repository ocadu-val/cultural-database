import Link from "next/link";
import { ContactUrlTable } from "@/components/admin/contact-url-table";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getAllEntries } from "@/actions/admin/get-all-entries";
import { createEntry } from "@/actions/admin/create-entry";
import { updateEntry } from "@/actions/admin/update-entry";
import { deleteEntry } from "@/actions/admin/delete-entry";
import { mergeEntry } from "@/actions/admin/merge-entry";
import { ContactUrlFormData } from "@/components/admin/contact-url-form";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ContactUrlPage({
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

  const result = await getAllEntries("contactUrl", {
    page,
    limit,
    search,
  });

  const handleAdd = async (formData: Omit<ContactUrlFormData, "id">) => {
    "use server";
    await createEntry("contactUrl", {
      slug: formData.slug,
      contactId: formData.contactId || null,
      url: formData.url,
    });
  };

  const handleEdit = async (formData: ContactUrlFormData) => {
    "use server";
    if (!formData.id) throw new Error("ID is required");
    await updateEntry("contactUrl", formData.id, {
      url: formData.url,
      contactId: formData.contactId !== undefined ? formData.contactId : undefined,
    });
  };

  const handleDelete = async (id: number) => {
    "use server";
    await deleteEntry("contactUrl", id);
  };

  const handleMerge = async (keeperId: number, duplicateId: number) => {
    "use server";
    await mergeEntry("contactUrl", keeperId, duplicateId);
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

        <ContactUrlTable
          data={
            result.entries as Array<{
              id: number;
              slug: string;
              url: string;
              contactId?: number | null;
              contactEmail?: string | null;
              contactPhone?: string | null;
            }>
          }
          total={result.total}
          currentPage={result.page}
          totalPages={result.totalPages}
          limit={result.limit}
          searchParams={params}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onMerge={handleMerge}
          tableName="Contact URL"
          tableDescription="Manage contact URLs in the database"
        />
      </div>
    </main>
  );
}
