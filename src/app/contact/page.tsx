import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact/contact-form";

export default function ContactPage() {
  return (
    <main className="w-full min-h-full flex-1 flex flex-col items-center justify-center bg-white py-12 px-4">
      <section className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-600 max-w-lg mx-auto">
            Want to learn more about the CCDC? Have questions for us? Want to partner up? Or have feedback and concerns? We&apos;d love to hear from you.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
            <CardDescription>Fill out the form below and we&apos;ll get back to you as soon as possible.</CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm origin="contact" />
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">You can also reach us through other channels. We&apos;re here to help!</p>
        </div>
      </section>
    </main>
  );
}
