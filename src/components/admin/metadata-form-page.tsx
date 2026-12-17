"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MultiSelect } from "@/components/ui/multi-select";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { getEntities } from "@/actions/admin/get-entities";
import { getThemes } from "@/actions/admin/get-themes";
import { getIndigenousCommunities } from "@/actions/admin/get-indigenous-communities";
import { getDomains } from "@/actions/admin/get-domains";
import { getLanguages } from "@/actions/admin/get-languages";
import { getLocations } from "@/actions/admin/get-locations";
import { getDataTypes } from "@/actions/admin/get-data-types";
import { getDataFormats } from "@/actions/admin/get-data-formats";
import { getContactPoints } from "@/actions/admin/get-contact-points";
import { getMetadataById } from "@/actions/admin/get-metadata-by-id";
import { CreateMetadataData } from "@/actions/admin/create-metadata";
import { DatePicker } from "@/components/ui/date-picker";
import { SectionNav, SectionNavMobile, type NavSection } from "@/components/catalogue/section-nav";
import { toast } from "sonner";

export interface MetadataFormData extends CreateMetadataData {
  id?: number;
}

interface MetadataFormPageProps {
  metadataId: number | null;
  onSubmit: (_data: CreateMetadataData) => Promise<void>;
}

const PROVINCES = [
  { value: "NL", label: "Newfoundland and Labrador" },
  { value: "QC", label: "Quebec" },
  { value: "ON", label: "Ontario" },
  { value: "BC", label: "British Columbia" },
  { value: "AB", label: "Alberta" },
  { value: "SK", label: "Saskatchewan" },
  { value: "MB", label: "Manitoba" },
  { value: "NS", label: "Nova Scotia" },
  { value: "PE", label: "Prince Edward Island" },
  { value: "NB", label: "New Brunswick" },
  { value: "YT", label: "Yukon" },
  { value: "NT", label: "Northwest Territories" },
  { value: "NU", label: "Nunavut" },
];

const FORM_SECTIONS: NavSection[] = [
  { id: "basic-info", label: "Basic Information" },
  { id: "access", label: "Access & Licensing" },
  { id: "validity-dates", label: "Validity Dates" },
  { id: "dataset-dates", label: "Dataset Dates" },
  { id: "entities", label: "Entities" },
  { id: "contact", label: "Contact" },
  { id: "categories", label: "Categories" },
  { id: "technical", label: "Technical Information" },
  { id: "privacy", label: "Privacy & Data Protection" },
];

export function MetadataFormPage({ metadataId, onSubmit }: MetadataFormPageProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch lookup data
  const { data: entitiesData, isLoading: isLoadingEntities } = useQuery({
    queryKey: ["entities"],
    queryFn: getEntities,
  });

  const { data: themesData, isLoading: isLoadingThemes } = useQuery({
    queryKey: ["themes"],
    queryFn: getThemes,
  });
  const { data: indigenousCommunitiesData, isLoading: isLoadingIndigenousCommunities } = useQuery({
    queryKey: ["indigenousCommunities"],
    queryFn: getIndigenousCommunities,
  });

  const { data: domainsData, isLoading: isLoadingDomains } = useQuery({
    queryKey: ["domains"],
    queryFn: getDomains,
  });

  const { data: languagesData, isLoading: isLoadingLanguages } = useQuery({
    queryKey: ["languages"],
    queryFn: getLanguages,
  });

  const { data: locationsData, isLoading: isLoadingLocations } = useQuery({
    queryKey: ["locations"],
    queryFn: getLocations,
  });

  const { data: dataTypesData, isLoading: isLoadingDataTypes } = useQuery({
    queryKey: ["dataTypes"],
    queryFn: getDataTypes,
  });

  const { data: dataFormatsData, isLoading: isLoadingDataFormats } = useQuery({
    queryKey: ["dataFormats"],
    queryFn: getDataFormats,
  });

  const { data: contactPointsData, isLoading: isLoadingContactPoints } = useQuery({
    queryKey: ["contactPoints"],
    queryFn: getContactPoints,
  });

  // Fetch full metadata data when editing
  const { data: fullMetadataData, isLoading: isLoadingMetadata } = useQuery({
    queryKey: ["metadata", metadataId],
    queryFn: () => getMetadataById(metadataId!),
    enabled: !!metadataId,
  });

  // Initialize form data - use conditional rendering with key instead of useEffect
  const initialFormData =
    metadataId && fullMetadataData
      ? {
          ...fullMetadataData,
          datasetCreatedAt: fullMetadataData.datasetCreatedAt ? new Date(fullMetadataData.datasetCreatedAt) : null,
          datasetUpdatedAt: fullMetadataData.datasetUpdatedAt ? new Date(fullMetadataData.datasetUpdatedAt) : null,
          themes: fullMetadataData.themes || [],
          indigenousCommunities: fullMetadataData.indigenousCommunities || [],
          culturalDomains: fullMetadataData.culturalDomains || [],
          transversalDomains: fullMetadataData.transversalDomains || [],
          relatedDomains: fullMetadataData.relatedDomains || [],
          locations: fullMetadataData.locations || [],
          languages: fullMetadataData.languages || [],
          dataTypes: fullMetadataData.dataTypes || [],
          dataFormats: fullMetadataData.dataFormats || [],
        }
      : {
          name: "",
          description: "",
          url: "",
          provinceCode: "",
          accessType: "",
          license: null,
          usageUrl: null,
          usageLimit: null,
          validFrom: null,
          validTo: null,
          contactId: null,
          adminId: null,
          ownerId: null,
          hostId: null,
          sponsorId: null,
          individualizedData: null,
          identifiableIndividuals: null,
          indigenousData: null,
          indigenousCommunityPermission: null,
          datasetCreatedAt: null,
          datasetUpdatedAt: null,
          themes: [],
          indigenousCommunities: [],
          culturalDomains: [],
          transversalDomains: [],
          relatedDomains: [],
          locations: [],
          languages: [],
          dataTypes: [],
          dataFormats: [],
        };

  const [formData, setFormData] = useState<MetadataFormData>(initialFormData);

  // Update formData when editing different metadata or when metadata loads
  useEffect(() => {
    setFormData(initialFormData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metadataId, fullMetadataData]);

  const entities = entitiesData || [];
  const themes = themesData || [];
  const indigenousCommunities = indigenousCommunitiesData || [];
  const domains = domainsData || [];
  const languages = languagesData || [];
  const locations = locationsData || [];
  const dataTypes = dataTypesData || [];
  const dataFormats = dataFormatsData || [];
  const contactPoints = contactPointsData || [];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length > 255) {
      newErrors.name = "Name must be 255 characters or less";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.url.trim()) {
      newErrors.url = "URL is required";
    } else if (formData.url.length > 255) {
      newErrors.url = "URL must be 255 characters or less";
    }

    if (!formData.provinceCode) {
      newErrors.provinceCode = "Province is required";
    }

    if (!formData.accessType.trim()) {
      newErrors.accessType = "Access type is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Incomplete data. Please check the form and try again.");
      console.log(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      await queryClient.invalidateQueries({ queryKey: ["metadata"] });
      toast.success(metadataId ? "Metadata entry updated successfully" : "Metadata entry created successfully");
      router.refresh();
      router.push("/admin/metadata");
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to save. Please try again.");
      setErrors({
        name: error instanceof Error ? error.message : "Failed to save. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (metadataId && isLoadingMetadata) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Loading metadata...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{metadataId ? "Edit Metadata" : "Create New Metadata"}</h1>
        <p className="text-muted-foreground mt-2">{metadataId ? "Update the metadata information." : "Create a new metadata entry."}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <SectionNavMobile sections={FORM_SECTIONS} />

        <div className="flex items-start gap-8">
          <SectionNav sections={FORM_SECTIONS} />

          <div className="min-w-0 flex-1 space-y-10">
            {/* Basic Info */}
            <section id="basic-info" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Basic Information</h2>
              <div className="grid gap-4 pt-4">
                {!metadataId && (
                  <div className="grid gap-2">
                    <label htmlFor="slug" className="text-sm font-medium">
                      Slug (auto-generated if empty)
                    </label>
                    <Input
                      id="slug"
                      value={formData.slug || ""}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="Leave empty to auto-generate"
                      maxLength={12}
                    />
                  </div>
                )}
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name *
                  </label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Dataset name"
                    maxLength={255}
                  />
                  {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                </div>
                <div className="grid gap-2">
                  <label htmlFor="description" className="text-sm font-medium">
                    Description *
                  </label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Dataset description"
                    className="flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
                </div>
                <div className="grid gap-2">
                  <label htmlFor="url" className="text-sm font-medium">
                    URL *
                  </label>
                  <Input
                    id="url"
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    placeholder="https://example.com"
                    maxLength={255}
                  />
                  {errors.url && <p className="text-sm text-red-500">{errors.url}</p>}
                </div>
                <div className="grid gap-2">
                  <label htmlFor="provinceCode" className="text-sm font-medium">
                    Province/Territory or Canada *
                  </label>
                  <select
                    id="provinceCode"
                    value={formData.provinceCode}
                    onChange={(e) => setFormData({ ...formData, provinceCode: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="">Select province/territory</option>
                    {PROVINCES.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  {errors.provinceCode && <p className="text-sm text-red-500">{errors.provinceCode}</p>}
                </div>
              </div>
            </section>

            {/* Access & Licensing */}
            <section id="access" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Access & Licensing</h2>
              <div className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <label htmlFor="accessType" className="text-sm font-medium">
                    Access Type *
                  </label>
                  <Input
                    id="accessType"
                    value={formData.accessType}
                    onChange={(e) => setFormData({ ...formData, accessType: e.target.value })}
                    placeholder="e.g., Open, Restricted"
                    maxLength={255}
                  />
                  {errors.accessType && <p className="text-sm text-red-500">{errors.accessType}</p>}
                </div>
                <div className="grid gap-2">
                  <label htmlFor="license" className="text-sm font-medium">
                    License
                  </label>
                  <Input
                    id="license"
                    value={formData.license || ""}
                    onChange={(e) => setFormData({ ...formData, license: e.target.value || null })}
                    placeholder="License information"
                    maxLength={512}
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="usageUrl" className="text-sm font-medium">
                    Usage URL
                  </label>
                  <Input
                    id="usageUrl"
                    type="url"
                    value={formData.usageUrl || ""}
                    onChange={(e) => setFormData({ ...formData, usageUrl: e.target.value || null })}
                    placeholder="https://example.com/usage"
                    maxLength={512}
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="usageLimit" className="text-sm font-medium">
                    Usage Limit
                  </label>
                  <textarea
                    id="usageLimit"
                    value={formData.usageLimit || ""}
                    onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value || null })}
                    placeholder="Usage restrictions or limitations"
                    className="flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
            </section>

            {/* Dates */}
            <section id="validity-dates" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Validity Dates</h2>
              <div className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <label htmlFor="validFrom" className="text-sm font-medium">
                    Valid From (Year)
                  </label>
                  <Input
                    id="validFrom"
                    type="number"
                    value={formData.validFrom || ""}
                    onChange={(e) => setFormData({ ...formData, validFrom: e.target.value ? parseInt(e.target.value, 10) : null })}
                    placeholder="2020"
                    min={1900}
                    max={2100}
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="validTo" className="text-sm font-medium">
                    Valid To (Year)
                  </label>
                  <Input
                    id="validTo"
                    type="number"
                    value={formData.validTo || ""}
                    onChange={(e) => setFormData({ ...formData, validTo: e.target.value ? parseInt(e.target.value, 10) : null })}
                    placeholder="2025"
                    min={1900}
                    max={2100}
                  />
                </div>
              </div>
            </section>

            {/* Dataset Dates */}
            <section id="dataset-dates" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Dataset Dates</h2>
              <div className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <label htmlFor="datasetCreatedAt" className="text-sm font-medium">
                    Dataset Created At
                  </label>
                  <DatePicker
                    id="datasetCreatedAt"
                    value={formData.datasetCreatedAt ? new Date(formData.datasetCreatedAt) : null}
                    onChange={(date) => setFormData({ ...formData, datasetCreatedAt: date ?? null })}
                    placeholder="Select creation date"
                    className="w-1/4"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="datasetUpdatedAt" className="text-sm font-medium">
                    Dataset Updated At
                  </label>
                  <DatePicker
                    id="datasetUpdatedAt"
                    value={formData.datasetUpdatedAt ? new Date(formData.datasetUpdatedAt) : null}
                    onChange={(date) => setFormData({ ...formData, datasetUpdatedAt: date ?? null })}
                    placeholder="Select last updated date"
                    className="w-1/4"
                  />
                </div>
              </div>
            </section>

            {/* Entities */}
            <section id="entities" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Entities</h2>
              <div className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <label htmlFor="adminId" className="text-sm font-medium flex items-center gap-2">
                    Admin Entity
                    {isLoadingEntities && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <select
                    id="adminId"
                    value={formData.adminId?.toString() || ""}
                    onChange={(e) => setFormData({ ...formData, adminId: e.target.value ? parseInt(e.target.value, 10) : null })}
                    disabled={isLoadingEntities}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">{isLoadingEntities ? "Loading entities..." : "Select admin entity (optional)"}</option>
                    {entities.map((e) => (
                      <option key={e.id} value={e.id.toString()}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-2">
                  <label htmlFor="ownerId" className="text-sm font-medium flex items-center gap-2">
                    Owner Entity
                    {isLoadingEntities && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <select
                    id="ownerId"
                    value={formData.ownerId?.toString() || ""}
                    onChange={(e) => setFormData({ ...formData, ownerId: e.target.value ? parseInt(e.target.value, 10) : null })}
                    disabled={isLoadingEntities}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">{isLoadingEntities ? "Loading entities..." : "Select owner entity (optional)"}</option>
                    {entities.map((e) => (
                      <option key={e.id} value={e.id.toString()}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-2">
                  <label htmlFor="hostId" className="text-sm font-medium flex items-center gap-2">
                    Host Entity
                    {isLoadingEntities && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <select
                    id="hostId"
                    value={formData.hostId?.toString() || ""}
                    onChange={(e) => setFormData({ ...formData, hostId: e.target.value ? parseInt(e.target.value, 10) : null })}
                    disabled={isLoadingEntities}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">{isLoadingEntities ? "Loading entities..." : "Select host entity (optional)"}</option>
                    {entities.map((e) => (
                      <option key={e.id} value={e.id.toString()}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-2">
                  <label htmlFor="sponsorId" className="text-sm font-medium flex items-center gap-2">
                    Sponsor Entity
                    {isLoadingEntities && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <select
                    id="sponsorId"
                    value={formData.sponsorId?.toString() || ""}
                    onChange={(e) => setFormData({ ...formData, sponsorId: e.target.value ? parseInt(e.target.value, 10) : null })}
                    disabled={isLoadingEntities}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">{isLoadingEntities ? "Loading entities..." : "Select sponsor entity (optional)"}</option>
                    {entities.map((e) => (
                      <option key={e.id} value={e.id.toString()}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Contact */}
            <section id="contact" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Contact</h2>
              <div className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <label htmlFor="contactId" className="text-sm font-medium flex items-center gap-2">
                    Contact Point
                    {isLoadingContactPoints && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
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
                          {cp.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Categories */}
            <section id="categories" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Categories</h2>
              <div className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Themes
                    {isLoadingThemes && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={themes.map((t) => ({ value: t.id.toString(), label: t.name || "" }))}
                    value={formData.themes?.map((t) => t.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, themes: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select themes"
                    isLoading={isLoadingThemes}
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Indigenous Communities
                    {isLoadingIndigenousCommunities && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={indigenousCommunities.map((c) => ({ value: c.id.toString(), label: c.name || "" }))}
                    value={formData.indigenousCommunities?.map((c) => c.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, indigenousCommunities: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select indigenous communities"
                    isLoading={isLoadingIndigenousCommunities}
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Cultural Domains
                    {isLoadingDomains && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={domains.map((d) => ({ value: d.id.toString(), label: d.name || "" }))}
                    value={formData.culturalDomains?.map((d) => d.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, culturalDomains: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select cultural domains"
                    isLoading={isLoadingDomains}
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Transversal Domains
                    {isLoadingDomains && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={domains.map((d) => ({ value: d.id.toString(), label: d.name || "" }))}
                    value={formData.transversalDomains?.map((d) => d.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, transversalDomains: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select transversal domains"
                    isLoading={isLoadingDomains}
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Related Domains
                    {isLoadingDomains && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={domains.map((d) => ({ value: d.id.toString(), label: d.name || "" }))}
                    value={formData.relatedDomains?.map((d) => d.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, relatedDomains: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select related domains"
                    isLoading={isLoadingDomains}
                  />
                </div>
              </div>
            </section>

            {/* Technical */}
            <section id="technical" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Technical Information</h2>
              <div className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Languages
                    {isLoadingLanguages && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={languages.map((l) => ({ value: l.id.toString(), label: l.name || "" }))}
                    value={formData.languages?.map((l) => l.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, languages: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select languages"
                    isLoading={isLoadingLanguages}
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Locations
                    {isLoadingLocations && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={locations.map((l) => ({ value: l.id.toString(), label: l.name || "" }))}
                    value={formData.locations?.map((l) => l.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, locations: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select locations"
                    isLoading={isLoadingLocations}
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Data Types
                    {isLoadingDataTypes && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={dataTypes.map((dt) => ({ value: dt.id.toString(), label: dt.name || "" }))}
                    value={formData.dataTypes?.map((dt) => dt.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, dataTypes: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select data types"
                    isLoading={isLoadingDataTypes}
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    Data Formats
                    {isLoadingDataFormats && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </label>
                  <MultiSelect
                    options={dataFormats.map((df) => ({ value: df.id.toString(), label: df.name || "" }))}
                    value={formData.dataFormats?.map((df) => df.toString()) || []}
                    onChange={(vals) => setFormData({ ...formData, dataFormats: vals.map((v) => parseInt(v, 10)) })}
                    placeholder="Select data formats"
                    isLoading={isLoadingDataFormats}
                  />
                </div>
              </div>
            </section>

            {/* Privacy */}
            <section id="privacy" className="scroll-mt-24">
              <h2 className="text-lg font-semibold border-b pb-2">Privacy & Data Protection</h2>
              <div className="grid gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="individualizedData"
                    checked={formData.individualizedData === true}
                    onChange={(e) => setFormData({ ...formData, individualizedData: e.target.checked || null })}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <label htmlFor="individualizedData" className="text-sm font-medium">
                    Individualized Data
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="identifiableIndividuals"
                    checked={formData.identifiableIndividuals === true}
                    onChange={(e) => setFormData({ ...formData, identifiableIndividuals: e.target.checked || null })}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <label htmlFor="identifiableIndividuals" className="text-sm font-medium">
                    Identifiable Individuals
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="indigenousData"
                    checked={formData.indigenousData === true}
                    onChange={(e) => setFormData({ ...formData, indigenousData: e.target.checked || null })}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <label htmlFor="indigenousData" className="text-sm font-medium">
                    Indigenous Data
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="indigenousCommunityPermission"
                    checked={formData.indigenousCommunityPermission === true}
                    onChange={(e) => setFormData({ ...formData, indigenousCommunityPermission: e.target.checked || null })}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <label htmlFor="indigenousCommunityPermission" className="text-sm font-medium">
                    Indigenous Community Permission
                  </label>
                </div>
              </div>
            </section>

            <div className="flex justify-end gap-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={() => router.push("/admin/metadata")} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : metadataId ? (
                  "Update Metadata"
                ) : (
                  "Create Metadata"
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
