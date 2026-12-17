import { HomeSearch } from "@/components/home-search";
import { Help } from "@/components/home/help";
import { HowWeHelp } from "@/components/home/how-we-help";
import { Stories } from "@/components/home/stories";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from "next/link";
import { PartnersSection } from "@/components/about/partners";

function PopularThemes() {
  const categories = [
    {
      slug: "t1",
      name: "Cultural Heritage",
      query: "category=pKGubMCf",
    },
    { slug: "t2", name: "Photograpy", query: "category=eB4JawWl" },
    { slug: "t3", name: "Visual Arts", query: "category=AfChlDHd" },
    { slug: "t4", name: "Film and Audiovisual", query: "category=FQivbKco" },
    { slug: "t5", name: "Performing Arts", query: "category=nG1LOdyH" },
    { slug: "t6", name: "Indigenous Art", query: "category=i1DVTfjq" },
    {
      slug: "t7",
      name: "Public Art",
      query: "category=GyUev6jp",
    },
    {
      slug: "t8",
      name: "Archiving and Preserving",
      query: "category=haXvVrVC",
    },
    {
      slug: "t9",
      name: "Cultural Workers",
      query: "category=8TqcTLXC",
    },
    {
      slug: "t10",
      name: "Cultural Economy",
      query: "category=zrNfuiND",
    },
    {
      slug: "t11",
      name: "Funding and Sponsorship",
      query: "category=Q998Os6f",
    },
    {
      slug: "t12",
      name: "Culture and Health",
      query: "category=lvO-8ITs",
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mt-2">
      {categories.map((category) => (
        <a
          key={category.slug}
          className="bg-neutral-900 text-white px-6 py-3 rounded-full
                         text-base font-medium transition-all duration-200
                         hover:bg-neutral-800 hover:scale-105 active:scale-95"
          href={`/catalogue?${category.query}`}
        >
          {category.name}
        </a>
      ))}
    </div>
  );
}

export default async function Home() {
  return (
    <main className="w-full min-h-full flex-1 flex flex-col items-center justify-center bg-white">
      <section className="min-h-[80vh] flex flex-col items-center justify-center w-full max-w-4xl px-8 mb-8">
        <div className="mb-16">
          <h1 className="text-5xl font-normal mb-6 text-center">Canadian Cultural Data Catalogue</h1>
        </div>

        <HomeSearch />

        <h3 className="text-xl font-semibold mt-8 text-center">Explore by Category</h3>
        <div className="mt-4">
          <PopularThemes />
        </div>
        <span className="text-lg font-bold my-4">or</span>
        <Link
          href="/catalogue"
          className="bg-neutral-50 border border-gray-300 px-6 py-3 rounded-full
                         text-base font-medium transition-all duration-200
                         hover:bg-neutral-200 hover:scale-105 active:scale-95"
        >
          Browse the entire catalogue from A to Z
        </Link>
      </section>
      <section className="min-h-[30vh] max-w-4xl flex justify-center mt-10">
        <p className="text-lg text-gray-900 font-semibold text-center">
          The Canadian Cultural Data Catalogue (CCDC) is a centralized searchable guide to cultural datasets and databases across the country. We identify and
          describe datasets from museums, galleries, archives, cultural organizations, governments, academic research initiatives, cultural industries and the
          private sector, making it easier to explore, compare, and connect with data that reflects the richness and diversity of Canada&apos;s cultural
          ecosystem.
        </p>
      </section>

      <section className="w-full min-h-[50vh] mb-12">
        <h2 className="text-4xl font-normal mb-6 text-center">Data Stories</h2>
        <div className="mt-10">
          <p className="max-w-4xl my-8 mx-auto text-center">
            Our Data Stories bring together thematic collections and illustrative examples showing how cultural data supports understanding, sustainability, and
            innovation across Canada&apos;s cultural landscape. Each story connects datasets that reflect evolving priorities and perspectives from
            institutions, communities, and archives.
          </p>
        </div>
        <div className="w-full flex flex-col justify-center items-center mb-8 gap-10">
          <Stories />
          <Button nativeButton={false} render={<a href="/data-stories" />}>
            See all Data Stories
          </Button>
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-4xl font-semibold mb-12 text-center">Why CCDC?</h2>
        <h3 className="text-2xl font-semibold mb-6 text-center">Empowering Cultural Insight Through Data</h3>
        <p className="max-w-4xl my-10 mx-auto text-center">
          The Canadian Cultural Data Catalogue (CCDC) helps cultural professionals, organizations, cultural industries, researchers, and policy makers navigate
          Canada&apos;s diverse cultural data landscape. We bring together well-documented, verified, and context-rich datasets to help you make informed
          decisions and tell stronger stories.
        </p>
        <HowWeHelp />
        <div className="w-fit mx-auto mb-12">
          <Button nativeButton={false} render={<Link href="/catalogue" />}>
            Browse the catalogue
          </Button>
        </div>
      </section>
      <section className="mb-10">
        <Help />
      </section>
      <PartnersSection />
      <section className="max-w-4xl min-h-[30vh] mt-12">
        <h2 className="text-4xl font-semibold mb-6 ">Frequently Asked Questions</h2>
        <div className="w-4xl mx-auto">
          <Accordion className="w-full max-w-4xl mx-auto" defaultValue={["item-1"]}>
            <AccordionItem value="item-1">
              <AccordionTrigger className="w-full max-w-4xl">What is the Canadian Cultural Data Catalogue (CCDC)?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  The CCDC is a searchable guide to cultural datasets and databases across Canada. It connects users to data from museums, archives,
                  governments, research projects, and community organizations.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="w-full max-w-4xl">Does the CCDC host or store the datasets?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  No. The CCDC does not host, store, or redistribute datasets. Instead, it catalogues metadata—descriptive information about datasets—and
                  provides direct links or contact information that lead users to the original data source, database, or institution where the data is
                  maintained.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="w-full max-w-4xl">How do I access the data listed in the CCDC?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Each dataset record includes a URL or contact point that directs users to the dataset&apos;s original hosting platform. Access conditions vary
                  and may include open access, restricted access, membership-based access, or on-site consultation, depending on the data owner.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="w-full max-w-4xl">Are all datasets open or publicly available?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  No. The CCDC includes both open and restricted datasets. Some datasets require permission, institutional affiliation, or on-site access. All
                  access conditions are clearly stated in the dataset&apos;s metadata record to support responsible and informed use.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="w-full max-w-4xl">Who owns the datasets listed in the CCDC?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  All datasets remain the intellectual property of their respective owners or stewards. Inclusion in the CCDC does not transfer ownership,
                  rights, or control. The catalogue exists solely to improve discoverability and transparency.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger className="w-full max-w-4xl">How does the CCDC handle Indigenous data?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Datasets that include Indigenous data or community-held knowledge are clearly identified. The CCDC follows the OCAP® and CARE principles,
                  ensuring Indigenous data sovereignty, transparency about permissions, and respect for community governance protocols.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger className="w-full max-w-4xl">How accurate and up to date is the information in the catalogue?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  The CCDC research team reviews and verifies metadata during the cataloguing process. However, datasets are maintained by external
                  organizations, and the CCDC cannot guarantee the ongoing accuracy or availability of external data. Update dates and frequency are included
                  where possible.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger className="w-full max-w-4xl">What if I cannot find the dataset I need?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  If you are looking for data tailored to a specific topic, region, or project, the Data Discovery Concierge service can assist by conducting a
                  curated search across the CCDC and relevant external sources.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9">
              <AccordionTrigger className="w-full max-w-4xl">Can I suggest a dataset to be included?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Yes. If you manage, produce, or are aware of a relevant cultural dataset, you can submit it using the Suggest a Dataset form. The CCDC team
                  will review the submission and follow up if additional information is needed.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10">
              <AccordionTrigger className="w-full max-w-4xl">How can organizations collaborate or partner with the CCDC?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Organizations interested in partnerships, research collaboration, or contributing to the catalogue are encouraged to contact the CCDC team
                  through the Get in Touch page.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
      <section className="max-w-6xl min-h-[30vh] mb-6 flex flex-col items-center justify-center">
        <h2 className="text-4xl font-semibold mb-6 text-center">Get in touch</h2>
        <p className="max-w-lg mx-auto mb-6">
          Want to learn more about the CCDC? Have more questions for us? Want to partner up? or have feedbacks and concerns?
        </p>
        <Button nativeButton={false} render={<Link href="/contact" />}>
          Contact us
        </Button>
      </section>
    </main>
  );
}
