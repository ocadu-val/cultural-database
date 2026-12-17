"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getOrgTypes } from "@/actions/admin/get-org-types";
import { generateId } from "@/lib/id";

export interface EntityFormData {
  id?: number;
  slug: string;
  name: string;
  orgType?: number | null;
}

interface EntityFormProps {
  open: boolean;
  onOpenChange: (_open: boolean) => void;
  onSubmit: (_data: EntityFormData) => Promise<void>;
  initialData?: EntityFormData;
  title: string;
  description: string;
}

export function EntityForm({ open, onOpenChange, onSubmit, initialData, title, description }: EntityFormProps) {
  const [formData, setFormData] = useState<EntityFormData>(
    initialData ?? {
      slug: generateId(),
      name: "",
      orgType: null,
    },
  );
  const [errors, setErrors] = useState<{ slug?: string; name?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: orgTypesData, isLoading: isLoadingOrgTypes } = useQuery({
    queryKey: ["orgTypes"],
    queryFn: getOrgTypes,
    enabled: open,
  });

  const orgTypes = orgTypesData ? orgTypesData.map((ot) => ({ id: ot.id, name: ot.name || "" })) : [];

  const validate = () => {
    const newErrors: { slug?: string; name?: string } = {};

    // Slug validation: only check length if provided, server will generate if empty
    if (formData.slug.trim() && formData.slug.length > 12) {
      newErrors.slug = "Slug must be 12 characters or less";
    }

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length > 255) {
      newErrors.name = "Name must be 255 characters or less";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      onOpenChange(false);
      setFormData({ slug: generateId(), name: "", orgType: null });
    } catch (error) {
      console.error("Form submission error:", error);
      setErrors({
        name: error instanceof Error ? error.message : "Failed to save. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label htmlFor="slug" className="text-sm font-medium">
                Slug {!initialData?.id && <span className="text-muted-foreground">(auto-generated)</span>}
              </label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="Auto-generated"
                maxLength={12}
                disabled={!!initialData?.id}
                readOnly={!initialData?.id}
                className={!initialData?.id ? "bg-muted cursor-not-allowed" : ""}
              />
              {errors.slug && <p className="text-sm text-red-500">{errors.slug}</p>}
            </div>
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Organization Name"
                maxLength={255}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>
            <div className="grid gap-2">
              <label htmlFor="orgType" className="text-sm font-medium">
                Organization Type
              </label>
              <select
                id="orgType"
                value={formData.orgType?.toString() || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    orgType: e.target.value ? parseInt(e.target.value, 10) : null,
                  })
                }
                disabled={isLoadingOrgTypes}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select organization type (optional)</option>
                {orgTypes.map((ot) => (
                  <option key={ot.id} value={ot.id.toString()}>
                    {ot.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
