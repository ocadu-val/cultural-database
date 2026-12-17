"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { generateIdShort } from "@/lib/id";

export interface AdminFormData {
  id?: number;
  slug: string;
  name: string;
}

interface AdminFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: AdminFormData) => Promise<void>;
  initialData?: AdminFormData;
  title: string;
  description: string;
}

export function AdminForm({ open, onOpenChange, onSubmit, initialData, title, description }: AdminFormProps) {
  const [formData, setFormData] = useState<AdminFormData>(
    initialData ?? {
      slug: generateIdShort(),
      name: "",
    },
  );
  const [errors, setErrors] = useState<{ slug?: string; name?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: { slug?: string; name?: string } = {};

    // Slug validation: only check length if provided, server will generate if empty
    if (formData.slug.trim() && formData.slug.length > 8) {
      newErrors.slug = "Slug must be 8 characters or less";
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
      setFormData({ slug: generateIdShort(), name: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      setErrors({ name: "Failed to save. Please try again." });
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
                maxLength={8}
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
                placeholder="e.g., English, French"
                maxLength={255}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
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
