import Link from "next/link";
import { ContactPointTable } from "@/components/admin/contact-point-table";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getAllEntries } from "@/actions/admin/get-all-entries";
import { createEntry } from "@/actions/admin/create-entry";
import { updateEntry } from "@/actions/admin/update-entry";
import { deleteEntry } from "@/actions/admin/delete-entry";
import { mergeEntry } from "@/actions/admin/merge-entry";
import { ContactPointFormData } from "@/components/admin/contact-point-form";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ContactPointPage({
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

  const result = await getAllEntries("contactPoint", {
    page,
    limit,
    search,
  });

  const handleAdd = async (formData: Omit<ContactPointFormData, "id">) => {
    "use server";
    await createEntry("contactPoint", {
      slug: formData.slug,
      name: formData.name,
      email: formData.email || null,
      phone: formData.phone || null,
      type: formData.type,
    });
  };

  const handleEdit = async (formData: ContactPointFormData) => {
    "use server";
    if (!formData.id) throw new Error("ID is required");
    await updateEntry("contactPoint", formData.id, {
      name: formData.name,
      email: formData.email !== undefined ? formData.email : undefined,
      phone: formData.phone !== undefined ? formData.phone : undefined,
      type: formData.type,
    });
  };

  const handleDelete = async (id: number) => {
    "use server";
    await deleteEntry("contactPoint", id);
  };

  const handleMerge = async (keeperId: number, duplicateId: number) => {
    "use server";
    await mergeEntry("contactPoint", keeperId, duplicateId);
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

        <ContactPointTable
          data={
            result.entries as Array<{
              id: number;
              slug: string;
              name: string;
              email?: string | null;
              phone?: string | null;
              type: string;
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
          tableName="Contact Point"
          tableDescription="Manage contact points in the database"
        />
      </div>
    </main>
  );
}
