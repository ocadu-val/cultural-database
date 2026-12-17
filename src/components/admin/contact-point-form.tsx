"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { generateIdShort } from "@/lib/id";

export interface ContactPointFormData {
  id?: number;
  slug: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  type: string;
}

interface ContactPointFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: ContactPointFormData) => Promise<void>;
  initialData?: ContactPointFormData;
  title: string;
  description: string;
}

export function ContactPointForm({ open, onOpenChange, onSubmit, initialData, title, description }: ContactPointFormProps) {
  const [formData, setFormData] = useState<ContactPointFormData>(
    initialData ?? {
      slug: generateIdShort(),
      name: "",
      email: null,
      phone: null,
      type: "",
    },
  );
  const [errors, setErrors] = useState<{
    slug?: string;
    name?: string;
    email?: string;
    type?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string) => {
    if (!email.trim()) return true; // Email is optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validate = () => {
    const newErrors: { slug?: string; name?: string; email?: string; type?: string } = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length > 255) {
      newErrors.name = "Name must be 255 characters or less";
    }


    // Slug validation: only check length if provided, server will generate if empty
    if (formData.slug.trim() && formData.slug.length > 8) {
      newErrors.slug = "Slug must be 8 characters or less";
    }

    if (formData.email && formData.email.trim() && !validateEmail(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.type.trim()) {
      newErrors.type = "Type is required";
    } else if (formData.type.length > 127) {
      newErrors.type = "Type must be 127 characters or less";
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
      setFormData({ slug: generateIdShort(), name: "", email: null, phone: null, type: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      setErrors({
        email: error instanceof Error ? error.message : "Failed to save. Please try again.",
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
                placeholder="e.g., Records Office"
                maxLength={255}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>
            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email (optional)
              </label>
              <Input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value.trim() || null,
                  })
                }
                placeholder="e.g., contact@example.com"
                maxLength={127}
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
            </div>
            <div className="grid gap-2">
              <label htmlFor="phone" className="text-sm font-medium">
                Phone (optional)
              </label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value.trim() || null,
                  })
                }
                placeholder="e.g., +1-555-123-4567"
                maxLength={127}
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="type" className="text-sm font-medium">
                Type
              </label>
              <Input
                id="type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                placeholder="e.g., Technical Support, General Inquiry"
                maxLength={127}
              />
              {errors.type && <p className="text-sm text-red-500">{errors.type}</p>}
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
