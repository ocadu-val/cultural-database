"use server";

import { LeadSchema } from "@/lib/types/lead";
import { leads } from "@/server/db/search";
import { generateId } from "@/lib/id";
import { z } from "zod";
import { validateTurnstile } from "@/server/turnstile/validate";

export async function submitLead(
  initialState: unknown,
  formData: FormData,
): Promise<{ success?: boolean; message?: string; errors: Record<string, string[]> | null }> {
  try {
    const validatedFields = LeadSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      organization: formData.get("organization"),
      origin: formData.get("origin"),
    });

    const token = formData.get("cf-turnstile-response") as string;

    const turnstileResult = await validateTurnstile(token);

    if (!turnstileResult.success) {
      return { success: false, message: "Invalid turnstile token. Please try again.", errors: null };
    }

    if (!validatedFields.success) {
      return {
        success: undefined,
        message: undefined,
        errors: z.flattenError(validatedFields.error).fieldErrors,
      };
    }

    const leadId = generateId();

    const lead = validatedFields.data;

    const leadDoc = {
      id: leadId,
      name: lead.name.trim(),
      email: lead.email.trim(),
      organization: lead.organization?.trim() || null,
      message: lead.message.trim(),
      origin: lead.origin,
      createdAt: new Date().toISOString(),
    };

    await leads.addDocuments([leadDoc]);

    return { success: true, message: "Thank you for your submission! We'll get back to you soon.", errors: null };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message || "Failed to submit your request. Please try again.", errors: null };
    }

    return { success: false, message: "An unexpected error occurred. Please try again later.", errors: null };
  }
}
