"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MultiSelect } from "@/components/ui/multi-select";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { getEntities } from "@/actions/admin/get-entities";
import { getThemes } from "@/actions/admin/get-themes";
import { getDomains } from "@/actions/admin/get-domains";
import { getLanguages } from "@/actions/admin/get-languages";
import { getLocations } from "@/actions/admin/get-locations";
import { getDataTypes } from "@/actions/admin/get-data-types";
import { getDataFormats } from "@/actions/admin/get-data-formats";
import { getContactPoints } from "@/actions/admin/get-contact-points";
import { getMetadataById } from "@/actions/admin/get-metadata-by-id";
import { CreateMetadataData } from "@/actions/admin/create-metadata";
import { generateId } from "@/lib/id";

export interface MetadataFormData extends CreateMetadataData {
  id?: number;
}

interface MetadataFormProps {
  open: boolean;
  onOpenChange: (_open: boolean) => void;
  onSubmit: (_data: MetadataFormData) => Promise<void>;
  initialData?: MetadataFormData;
  title: string;
  description: string;
}

const PROVINCES = [
  { value: "NL", label: "Newfoundland and Labrador" },
  { value: "QC", label: "Quebec" },
  { value: "ON", label: "Ontario" },
  { value: "BC", label: "British Columbia" },
];

export function MetadataForm({ open, onOpenChange, onSubmit, initialData, title, description }: MetadataFormProps) {
  const [formData, setFormData] = useState<MetadataFormData>({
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
    themes: [],
    culturalDomains: [],
    transversalDomains: [],
    relatedDomains: [],
    locations: [],
    languages: [],
    dataTypes: [],
    dataFormats: [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch lookup data
  const { data: entitiesData, isLoading: isLoadingEntities } = useQuery({
    queryKey: ["entities"],
    queryFn: getEntities,
    enabled: open,
  });

  const { data: themesData, isLoading: isLoadingThemes } = useQuery({
    queryKey: ["themes"],
    queryFn: getThemes,
    enabled: open,
  });

  const { data: domainsData, isLoading: isLoadingDomains } = useQuery({
    queryKey: ["domains"],
    queryFn: getDomains,
    enabled: open,
  });

  const { data: languagesData, isLoading: isLoadingLanguages } = useQuery({
    queryKey: ["languages"],
    queryFn: getLanguages,
    enabled: open,
  });

  const { data: locationsData, isLoading: isLoadingLocations } = useQuery({
    queryKey: ["locations"],
    queryFn: getLocations,
    enabled: open,
  });

  const { data: dataTypesData, isLoading: isLoadingDataTypes } = useQuery({
    queryKey: ["dataTypes"],
    queryFn: getDataTypes,
    enabled: open,
  });

  const { data: dataFormatsData, isLoading: isLoadingDataFormats } = useQuery({
    queryKey: ["dataFormats"],
    queryFn: getDataFormats,
    enabled: open,
  });

  const { data: contactPointsData, isLoading: isLoadingContactPoints } = useQuery({
    queryKey: ["contactPoints"],
    queryFn: getContactPoints,
    enabled: open,
  });

  // Fetch full metadata data when editing
  const { data: fullMetadataData, isLoading: _isLoadingMetadata } = useQuery({
    queryKey: ["metadata", initialData?.id],
    queryFn: () => getMetadataById(initialData!.id!),
    enabled: open && !!initialData?.id,
  });

  useEffect(() => {
    if (initialData?.id && fullMetadataData) {
      setFormData({
        ...fullMetadataData,
        themes: fullMetadataData.themes || [],
        culturalDomains: fullMetadataData.culturalDomains || [],
        transversalDomains: fullMetadataData.transversalDomains || [],
        relatedDomains: fullMetadataData.relatedDomains || [],
        locations: fullMetadataData.locations || [],
        languages: fullMetadataData.languages || [],
        dataTypes: fullMetadataData.dataTypes || [],
        dataFormats: fullMetadataData.dataFormats || [],
      });
    } else if (initialData) {
      setFormData({
        ...initialData,
        themes: initialData.themes || [],
        culturalDomains: initialData.culturalDomains || [],
        transversalDomains: initialData.transversalDomains || [],
        relatedDomains: initialData.relatedDomains || [],
        locations: initialData.locations || [],
        languages: initialData.languages || [],
        dataTypes: initialData.dataTypes || [],
        dataFormats: initialData.dataFormats || [],
      });
    } else {
      // Auto-generate slug when creating new entry
      const autoSlug = generateId();
      setFormData({
        slug: autoSlug,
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
        themes: [],
        culturalDomains: [],
        transversalDomains: [],
        relatedDomains: [],
        locations: [],
        languages: [],
        dataTypes: [],
        dataFormats: [],
      });
    }
  }, [fullMetadataData, initialData, open]);

  const entities = entitiesData || [];
  const themes = themesData || [];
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
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      onOpenChange(false);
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
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <Accordion multiple defaultValue={["basic"]} className="w-full">
            {/* Basic Info */}
            <AccordionItem value="basic">
              <AccordionTrigger>Basic Information</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
                  {!initialData?.id && (
                    <div className="grid gap-2">
                      <label htmlFor="slug" className="text-sm font-medium">
                        Slug <span className="text-muted-foreground">(auto-generated)</span>
                      </label>
                      <Input
                        id="slug"
                        value={formData.slug || ""}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        placeholder="Auto-generated"
                        maxLength={12}
                        readOnly
                        className="bg-muted cursor-not-allowed"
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
                      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
                      Province *
                    </label>
                    <select
                      id="provinceCode"
                      value={formData.provinceCode}
                      onChange={(e) => setFormData({ ...formData, provinceCode: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select province</option>
                      {PROVINCES.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    {errors.provinceCode && <p className="text-sm text-red-500">{errors.provinceCode}</p>}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Access & Licensing */}
            <AccordionItem value="access">
              <AccordionTrigger>Access & Licensing</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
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
                      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Dates */}
            <AccordionItem value="dates">
              <AccordionTrigger>Validity Dates</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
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
              </AccordionContent>
            </AccordionItem>

            {/* Entities */}
            <AccordionItem value="entities">
              <AccordionTrigger>Entities</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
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
              </AccordionContent>
            </AccordionItem>

            {/* Contact */}
            <AccordionItem value="contact">
              <AccordionTrigger>Contact</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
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
                            {cp.email || cp.phone || cp.type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Categories */}
            <AccordionItem value="categories">
              <AccordionTrigger>Categories</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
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
              </AccordionContent>
            </AccordionItem>

            {/* Technical */}
            <AccordionItem value="technical">
              <AccordionTrigger>Technical Information</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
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
              </AccordionContent>
            </AccordionItem>

            {/* Privacy */}
            <AccordionItem value="privacy">
              <AccordionTrigger>Privacy & Data Protection</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 py-4">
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
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <DialogFooter className="mt-4">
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
