"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getContactPoints } from "@/actions/admin/get-contact-points";
import { generateIdShort } from "@/lib/id";

export interface ContactUrlFormData {
  id?: number;
  slug: string;
  contactId?: number | null;
  url: string;
}

interface ContactUrlFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: ContactUrlFormData) => Promise<void>;
  initialData?: ContactUrlFormData;
  title: string;
  description: string;
}

export function ContactUrlForm({ open, onOpenChange, onSubmit, initialData, title, description }: ContactUrlFormProps) {
  const [formData, setFormData] = useState<ContactUrlFormData>(
    initialData ?? {
      slug: generateIdShort(),
      contactId: null,
      url: "",
    },
  );
  const [errors, setErrors] = useState<{ slug?: string; url?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: contactPointsData, isLoading: isLoadingContactPoints } = useQuery({
    queryKey: ["contactPoints"],
    queryFn: getContactPoints,
    enabled: open,
  });

  const contactPoints = contactPointsData || [];

  const validateUrl = (url: string) => {
    if (!url.trim()) return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const validate = () => {
    const newErrors: { slug?: string; url?: string } = {};

    // Slug validation: only check length if provided, server will generate if empty
    if (formData.slug.trim() && formData.slug.length > 8) {
      newErrors.slug = "Slug must be 8 characters or less";
    }

    if (!formData.url.trim()) {
      newErrors.url = "URL is required";
    } else if (!validateUrl(formData.url)) {
      newErrors.url = "Invalid URL format";
    } else if (formData.url.length > 255) {
      newErrors.url = "URL must be 255 characters or less";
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
      setFormData({ slug: generateIdShort(), contactId: null, url: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      setErrors({
        url: error instanceof Error ? error.message : "Failed to save. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getContactPointLabel = (cp: { id: number; email: string | null; phone: string | null; type: string }) => {
    const parts: string[] = [];
    if (cp.email) parts.push(cp.email);
    if (cp.phone) parts.push(cp.phone);
    if (cp.type) parts.push(`(${cp.type})`);
    return parts.length > 0 ? parts.join(" - ") : `Contact Point #${cp.id}`;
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
              <label htmlFor="contactId" className="text-sm font-medium">
                Contact Point (optional)
              </label>
              <Select
                value={formData.contactId?.toString() ?? "none"}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    contactId: !value || value === "none" ? null : parseInt(value, 10),
                  })
                }
                disabled={isLoadingContactPoints}
              >
                <SelectTrigger id="contactId" className="w-full">
                  <SelectValue placeholder={isLoadingContactPoints ? "Loading contact points..." : "Select contact point (optional)"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">{isLoadingContactPoints ? "Loading contact points..." : "Select contact point (optional)"}</SelectItem>
                  {contactPoints.map((cp) => (
                    <SelectItem key={cp.id} value={cp.id.toString()}>
                      {getContactPointLabel(cp)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <label htmlFor="url" className="text-sm font-medium">
                URL
              </label>
              <Input
                id="url"
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="e.g., https://example.com"
                maxLength={255}
              />
              {errors.url && <p className="text-sm text-red-500">{errors.url}</p>}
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
