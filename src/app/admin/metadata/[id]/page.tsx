import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { MetadataFormPage, type MetadataFormData } from "@/components/admin/metadata-form-page";
import { createMetadata } from "@/actions/admin/create-metadata";
import { updateMetadata } from "@/actions/admin/update-metadata";

export default async function MetadataEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    redirect("/admin/sign-in");
  }

  const { id } = await params;
  const isNew = id === "new";
  const metadataId = isNew ? null : parseInt(id, 10);

  if (!isNew && isNaN(metadataId!)) {
    redirect("/admin/metadata");
  }

  const handleSubmit = async (formData: MetadataFormData) => {
    "use server";
    if (isNew) {
      await createMetadata(formData);
    } else {
      await updateMetadata(metadataId!, formData);
    }
    revalidatePath("/admin/metadata");
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link href="/admin/metadata">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Metadata List
            </Button>
          </Link>
        </div>

        <MetadataFormPage metadataId={metadataId} onSubmit={handleSubmit} />
      </div>
    </main>
  );
}
