import { Button } from "@/components/ui/button";
import Link from "next/link";
import { TeamMember } from "@/components/about/team-member";
import { PartnersSection } from "@/components/about/partners";

export default function AboutPage() {
  return (
    <main className="w-full min-h-full flex-1 flex flex-col items-center bg-white py-16">
      <div className="w-full max-w-4xl px-8 space-y-20">
        <section className="flex flex-col items-center justify-center">
          <h1 className="text-6xl font-bold mb-6 text-center">About the CCDC</h1>
        </section>

        <section className="space-y-6">
          <p className="text-base leading-relaxed">
            The Canadian Cultural Data Catalogue (CCDC) is a national initiative developed through collaboration between OCAD University and SynapseC under the
            Data Echo Culture partnership. The project emerged from the realization that cultural data in Canada—spanning arts, heritage, and creative
            industries—was fragmented and difficult to access.
          </p>
          <p className="text-base leading-relaxed">
            To address this gap, the Building a Data Fluent Canadian Cultural Sector initiative was launched, using a forensic research approach to identify,
            document, and describe datasets across Canada. The CCDC functions as a &quot;database of datasets and databases,&quot; offering a centralized,
            searchable catalogue that connects artists, researchers, policymakers, and organizations with cultural data resources.
          </p>
        </section>

        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Mission</h2>
              <p className="text-base leading-relaxed">
                To empower Canada&apos;s cultural sector with a comprehensive, accessible, and ethically governed catalogue of cultural datasets that supports
                data-driven decision-making, research, and collaboration.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-4">Vision</h2>
              <p className="text-base leading-relaxed">
                A data-fluent Canadian cultural ecosystem where open, ethical, and collaborative use of data enhances cultural visibility, informs equitable
                policy, and strengthens communities across regions and disciplines.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-4xl font-semibold text-center mb-6">Metadata standards</h2>
          <p className="text-base leading-relaxed">
            Metadata is the foundation of the CCDC. Each dataset is described using a structured metadata schema based on international and national standards,
            ensuring consistency and interoperability across institutions.
          </p>
          <p className="text-base leading-relaxed">
            The metadata schema framework was informed by the Urban Data Centre&apos;s maturity model (University of Toronto). We categorizes datasets under six
            primary components:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-lg bg-gray-200">
              <h3 className="text-lg font-semibold mb-2">Content</h3>
              <p className="text-base leading-relaxed">Dataset title, description, subject area, and cultural categories.</p>
            </div>
            <div className="p-6 rounded-lg bg-gray-200">
              <h3 className="text-lg font-semibold mb-2">Provenance</h3>
              <p className="text-base leading-relaxed">When and how the dataset was created or updated.</p>
            </div>
            <div className="p-6 rounded-lg bg-gray-200">
              <h3 className="text-lg font-semibold mb-2">License & Access</h3>
              <p className="text-base leading-relaxed">Access conditions and use rights (open, restricted, membership-only, or physical).</p>
            </div>
            <div className="p-6 rounded-lg bg-gray-200">
              <h3 className="text-lg font-semibold mb-2">Contact</h3>
              <p className="text-base leading-relaxed">Dataset owners, maintainers, and points of contact.</p>
            </div>
            <div className="p-6 rounded-lg bg-gray-200">
              <h3 className="text-lg font-semibold mb-2">Temporal / Geospatial</h3>
              <p className="text-base leading-relaxed">Geographic coverage and period of validity.</p>
            </div>
            <div className="p-6 rounded-lg bg-gray-200">
              <h3 className="text-lg font-semibold mb-2">Citation Networks</h3>
              <p className="text-base leading-relaxed">Relationships between datasets and their references (in development).</p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-4xl font-semibold text-center mb-6">Catalog scope</h2>
          <p className="text-base leading-relaxed">
            The Canadian Cultural Data Catalogue (CCDC) is hosted at OCAD University and operates under a research mandate that supports experimental, ethical,
            and collaborative development. To date, the catalogue includes over 1,500 cultural datasets, spanning national funding programs, provincial and
            regional collections, cultural assessments, and research reports.
          </p>
          <p className="text-base leading-relaxed">
            Our current geographic focus includes Newfoundland and Labrador, Quebec, and Ontario, with future expansion planned for the Prairies and the West
            Coast. All datasets are described using standardized metadata, enabling users to discover, evaluate, and access them through their original sources.
            The CCDC does not host data; it functions as a curated, searchable guide to where cultural data exists and how it can be accessed.
          </p>
          <p className="text-base leading-relaxed">
            For this project, cultural datasets are broadly defined as structured information related to Canadian culture and lifestyle. This includes archives,
            heritage, performances, film, literature, applied arts, funding, community arts, Indigenous cultures, and research on the social impacts of cultural
            practices. Through this approach, the CCDC supports efficient access to high-quality, actionable information and helps users better understand
            Canada&apos;s evolving cultural landscape.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-4xl font-semibold text-center mb-6">OCAP/CARE</h2>
          <p className="text-base leading-relaxed">
            The CCDC recognizes the inherent rights of First Nations, Inuit, and Métis peoples to govern their cultural information. Our work is guided by the
            OCAP® and CARE principles, which are embedded in how we identify, document, and describe datasets involving Indigenous communities and knowledge.
          </p>
          <p className="text-base leading-relaxed">
            The CCDC acts solely as a discovery tool, not a repository of Indigenous-owned content. We catalogue only metadata for information that communities
            or data stewards have made publicly available, and we respect the access conditions they define. Our metadata schema includes explicit fields to
            identify Indigenous content, name the relevant community, record whether community permission exists, and indicate who collected the data.
          </p>
          <p className="text-base leading-relaxed">
            During the identification process, we look for clear indicators of Indigenous involvement, such as Indigenous authorship, community-led research
            methodologies, Indigenous languages, oral histories, or land-based knowledge. When datasets appear on non-Indigenous platforms, we assess whether
            ownership and permissions are clearly documented. If this is unclear, the dataset is flagged for further review.
          </p>
          <p className="text-base leading-relaxed">
            Through these practices, the CCDC aims to support ethical stewardship, transparency, and respect for Indigenous data sovereignty within
            Canada&apos;s cultural data ecosystem.
          </p>
        </section>

        <section className="w-full space-y-6">
          <h2 className="text-4xl font-semibold text-center mb-10">Our Team</h2>
          <div className="mx-auto w-fit grid grid-cols-1 md:grid-cols-2 gap-12">
            <TeamMember name="Sara Diamond" role="Co-Principal Investigators" avatarUrl="/assets/team/Sara.jpg" />
            <TeamMember name="Michael Li" role="Research Assistant" avatarUrl="/assets/team/Michael.jpg" />
            <TeamMember name="Silvana Sari" role="Research Assistant" avatarUrl="/assets/team/Silvana.jpg" />
            <TeamMember name="Juan Sulca" role="Research Assistant" avatarUrl="/assets/team/Juan.jpg" />
            <TeamMember name="Juliette Dennis" role="Advisors" avatarUrl="/assets/team/Juliette.jpg" />
            <TeamMember name="Miriam Kramer" role="Advisors" avatarUrl="/assets/team/Miriam.jpg" />
          </div>
        </section>

        <PartnersSection />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col items-center justify-between text-center space-y-4">
            <h2 className="text-2xl font-semibold">Connect with us</h2>
            <p className="text-base leading-relaxed">
              Want to learn more about the CCDC? Have more questions for us? Want to partner up? or have feedbacks and concerns?
            </p>
            <Button nativeButton={false} render={<Link href="/contact" />} className="bg-neutral-900 text-white hover:bg-neutral-800">
              Get in touch
            </Button>
          </div>
          <div className="flex flex-col items-center justify-between text-center space-y-4">
            <h2 className="text-2xl font-semibold">Brows the entire catalogue</h2>
            <p className="text-base leading-relaxed">Browse the complete catalogue of datasets from academic, public, and cultural institutions.</p>
            <Button nativeButton={false} render={<Link href="/catalogue" />} className="bg-neutral-900 text-white hover:bg-neutral-800">
              Browse
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
