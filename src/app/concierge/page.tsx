import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ContactForm } from "@/components/contact/contact-form";

export default function ConciergePage() {
  return (
    <main className="w-full min-h-full flex-1 flex flex-col items-center bg-white scroll-smooth">
      <section className="w-full py-16 flex flex-col items-center justify-center">
        <div className="w-full max-w-4xl px-8 text-center space-y-6">
          <h1 className="text-5xl font-bold">Data Discovery Concierge</h1>
          <p className="text-base leading-relaxed max-w-3xl mx-auto">
            The CCDC Data Discovery Concierge is a personalized research support service that helps you find cultural datasets relevant to your project. We
            curate, evaluate, and summarize the most relevant datasets across Canada, saving you time and improving data quality in your work.
          </p>
          <Button nativeButton={false} render={<a href="#contact" />} className="bg-neutral-900 text-white hover:bg-neutral-800">
            Request Service
          </Button>
        </div>
      </section>

      <section className="w-full max-w-4xl px-8 py-16">
        <h2 className="text-4xl font-bold mb-12">How it will work</h2>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 border-l-2 border-dashed border-neutral-600"></div>

          <div className="space-y-12">
            <div className="relative flex items-start gap-8">
              <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-neutral-900 border-4 border-white"></div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-bold mb-3">Intake & Scoping</h3>
                <p className="text-base leading-relaxed">
                  Begin by submitting a short request form describing your project and data needs. Once received, we will send a follow-up email to schedule a
                  consultation meeting to better understand your goals, intended use, and any specific considerations.
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-8">
              <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-neutral-900 border-4 border-white"></div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-bold mb-3">Discovery Search</h3>
                <p className="text-base leading-relaxed">
                  After the consultation, our team conducts a comprehensive search and assessment of datasets from the CCDC catalogue and external sources. We
                  screen each dataset for relevance, documentation quality, accessibility, and alignment with your goals. This process ensures that only
                  credible and well-documented sources are included.
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-8">
              <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-neutral-900 border-4 border-white"></div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-bold mb-3">Curation & Synthesis</h3>
                <p className="text-base leading-relaxed">
                  We curate the best-matching datasets and synthesize findings into a deliverable package. Timing depends on request complexity, but typical
                  turnaround is 2-4 weeks.
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-8">
              <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-neutral-900 border-4 border-white"></div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-bold mb-3">Delivery & Review</h3>
                <p className="text-base leading-relaxed">
                  You will receive two deliverables which include a Dataset List and a Summary Document. We&apos;ll schedule a brief review session to walk
                  through the results and answer any questions.
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-8">
              <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-neutral-900 border-4 border-white"></div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-bold mb-3">Revisions & Finalization</h3>
                <p className="text-base leading-relaxed">
                  One round of revisions is included to refine or expand the dataset list as needed. Additional requests or extended searches can be scoped
                  separately.
                </p>
              </div>
            </div>

            <div className="relative flex items-start gap-8">
              <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-neutral-900 border-4 border-white"></div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-bold mb-3">Handoff & Optional Support</h3>
                <p className="text-base leading-relaxed">Final deliverables are shared in your preferred format.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-4xl px-8 py-16">
        <h2 className="text-4xl font-bold mb-12">Deliverables</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4 bg-neutral-100 rounded-lg p-8">
            <div className="w-full h-48">
              <Image src="/assets/images/dataset.svg" alt="Dataset icon" width={86} height={86} />
            </div>
            <h3 className="text-xl font-bold">Dataset List</h3>
            <p className="leading-relaxed">
              A detailed inventory of relevant datasets with metadata such as title, source, publisher, license, provenance, ownership, access conditions, and
              update frequency.
            </p>
          </div>

          <div className="space-y-4 bg-neutral-100 rounded-lg p-8">
            <div className="w-full h-48">
              <Image src="/assets/images/document.svg" alt="Dataset icon" width={86} height={86} />
            </div>
            <h3 className="text-xl font-bold">Summary Document</h3>
            <ul className="text-sm list-disc list-inside space-y-2 leading-relaxed">
              <li className="m-0">Search rationale and methodology</li>
              <li className="m-0">Recommended datasets and their applications</li>
              <li className="m-0">Ethical considerations (e.g., Indigenous data governance, privacy)</li>
              <li className="m-0">Next steps for integrating the data into your project</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="w-full max-w-4xl px-8 py-16">
        <h2 className="text-4xl font-bold mb-8">Contact us to request data concierge service</h2>
        <ContactForm origin="concierge" />
      </section>
    </main>
  );
}
