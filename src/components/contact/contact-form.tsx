"use client";

import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useActionState, useState } from "react";
import { submitLead } from "@/actions/submit-lead";
import { Alert, AlertTitle, AlertDescription } from "../ui/alert";
import { AlertCircleIcon, CircleCheck } from "lucide-react";
import { env } from "@/env";
import { Turnstile } from "@marsidev/react-turnstile";
import { Textarea } from "../ui/textarea";

export function ContactForm(props: { origin: "contact" | "concierge" }) {
  const [showTurnstile, setShowTurnstile] = useState(false);
  const [state, formAction, pending] = useActionState(submitLead, { success: undefined, message: undefined, errors: null });
  const [turnstileState, setTurnstileState] = useState("unsolved");

  const handleUserIntent = () => {
    setShowTurnstile((prev) => {
      if (!prev) return true;
      return prev;
    });
  };

  const handleTurnstileSuccess = (_token: string) => {
    setTurnstileState("solved");
  };

  return (
    <form className="space-y-6" action={formAction} onInput={handleUserIntent} onFocus={handleUserIntent}>
      <div className="space-y-2">
        <input type="hidden" name="origin" value={props.origin} />
        <label htmlFor="name" className="text-sm font-medium text-foreground">
          Name
        </label>
        <Input id="name" name="name" type="text" placeholder="Your name" required disabled={pending} />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <Input id="email" name="email" type="email" placeholder="your.email@example.com" required disabled={pending} />
      </div>

      <div className="space-y-2">
        <label htmlFor="organization" className="text-sm font-medium text-foreground">
          Organization
        </label>
        <Input id="organization" name="organization" type="text" placeholder="Type your organization here" className="w-full" disabled={pending} />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Message
        </label>
        <Textarea id="message" name="message" rows={6} placeholder="Your message..." required disabled={pending} />
      </div>

      {state.errors && (
        <Alert variant="destructive" className="max-w-md">
          <AlertCircleIcon />
          <AlertTitle>Invalid Form Fields</AlertTitle>
          <AlertDescription></AlertDescription>
        </Alert>
      )}

      {state.message && (
        <Alert className="w-full">
          <CircleCheck />
          <AlertTitle>You are all set!</AlertTitle>
          <AlertDescription>We&apos;ll get back to you as soon as possible.</AlertDescription>
        </Alert>
      )}

      {showTurnstile && <Turnstile siteKey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} onSuccess={handleTurnstileSuccess} options={{ theme: "light" }} />}

      <Button type="submit" className="w-full" size="lg" disabled={pending || turnstileState !== "solved"}>
        {pending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
