import * as z from "zod";
import { env } from "@/env";

const TurnstileResponseSchema = z.object({
  success: z.boolean(),
  challenge_ts: z.string(),
  hostname: z.string(),
  "error-codes": z.array(z.string()),
  action: z.optional(z.string()),
  cdata: z.optional(z.string()),
  metadata: z.optional(
    z.object({
      ephemeral_id: z.optional(z.string()),
    }),
  ),
});

export async function validateTurnstile(token: string) {
  const formData = new FormData();
  formData.append("secret", env.TURNSTILE_SECRET_KEY);
  formData.append("response", token);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });

    const body = await response.json();
    const result = TurnstileResponseSchema.parse(body);
    return result;
  } catch (error) {
    console.error("Turnstile validation error:", error);
    return { success: false, "error-codes": ["internal-error"] };
  }
}
