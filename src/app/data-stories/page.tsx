import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function DataStoriesPage() {
  return (
    <main className="w-full min-h-full flex-1 flex flex-col items-center bg-white py-16">
      <section className="w-full min-h-[40vh] max-w-4xl px-8 space-y-20 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-6 text-center">Data Stories</h1>
        <p className="text-base text-gray-900 text-center">
          Data Stories bring together thematic collections and illustrative examples showing how cultural data supports understanding, sustainability, and
          innovation across Canada&apos;s cultural landscape. Each story connects datasets that reflect evolving priorities and perspectives from institutions,
          communities, and archives, contributing to a richer and more inclusive view of cultural life.
        </p>
      </section>
      <div className="w-full max-w-4xl px-8 space-y-20">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-left">Supporting Seniors&apos; Wellness Programming</h2>

          <div className="w-full">
            <Image
              src="/assets/images/seniors.jpeg"
              alt="Seniors talking"
              width={1200}
              height={400}
              className="w-full h-48 md:h-72 lg:h-96 object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>

          <div className="flex flex-row gap-8">
            <div className="flex-1">
              <p className="text-sm leading-relaxed">
                An organization is developing an arts-based wellness program for seniors—combining guided art-viewing sessions, creative workshops, and
                community gatherings to foster connection, support cognitive engagement, and enhance well-being.
              </p>
            </div>
            <div className="flex-2">
              <p className="text-sm font-semibold leading-relaxed mb-4">To inform the design of this program, the organization might explore:</p>
              <ul className="text-sm list-disc list-inside space-y-2">
                <li className="m-0">Demographic data on senior populations by neighbourhood.</li>
                <li className="m-0">Health data on social isolation or dementia risk.</li>
                <li className="m-0">Audience data on accessibility and participation preferences.</li>
                <li className="m-0">Internal data on collection or exhibition themes that resonate emotionally.</li>
              </ul>
            </div>
          </div>

          <p className="text-sm leading-relaxed">
            Through the CCDC, the organization could access Statistics Canada demographic datasets mapping senior populations alongside municipal health data,
            such as the City of Hamilton&apos;s Community Health Status Report. These sources can help identify areas where wellness programming may have the
            greatest impact. The CCDC&apos;s catalogue of academic and evaluation studies connecting arts engagement to senior well-being could also strengthen
            funding applications and demonstrate community value.
          </p>

          <div className="pt-4">
            <Button
              nativeButton={false}
              render={<Link href="/catalogue?theme=0KX6irGK&theme=RGTbc7pB&theme=7I-8wtDs&theme=7Gm4zZH2&theme=lE7q2jsM&theme=5ofzhk6P" />}
              className="bg-neutral-900 text-white hover:bg-neutral-800"
            >
              View Full Dataset Collection
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-left">Activating Museum Spaces for Performing Arts</h2>

          <div className="w-full">
            <Image
              src="/assets/images/museum.jpeg"
              alt="people in art battle"
              width={1200}
              height={400}
              className="w-full h-48 md:h-72 lg:h-96 object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>

          <div className="flex flex-row gap-8">
            <div className="flex-1">
              <p className="text-sm leading-relaxed">
                Museums and galleries are increasingly exploring ways to activate their spaces through live performance. This approach builds cross-disciplinary
                connections, attracts new audiences, and creates opportunities for collaboration across cultural sectors.
              </p>
            </div>
            <div className="flex-2">
              <p className="text-sm font-semibold leading-relaxed mb-4">To plan such initiatives effectively, an organization might explore datasets on:</p>
              <ul className="list-disc list-inside space-y-2 text-sm">
                <li className="m-0">Performing arts attendance trends and ticket sales by genre or region.</li>
                <li className="m-0">Demographic differences between performing and visual arts audiences.</li>
                <li className="m-0">Visitor satisfaction and engagement from past events.</li>
              </ul>
            </div>
          </div>

          <p className="text-sm leading-relaxed">
            The CCDC connects users to datasets such as the Arts Tracking Survey by Business/Arts, which provides timely insights into audience engagement
            across disciplines. Complementary datasets—such as FootFall by Environics Analytics—can reveal visitor movement patterns across venues. By combining
            these resources, organizations can align programming with audience interests, optimize scheduling, and design data-informed engagement strategies.
          </p>

          <div className="pt-4">
            <Button
              nativeButton={false}
              render={
                <Link href="/catalogue?theme=lE7q2jsM&theme=LfiByJpn&theme=b-ZqUZpD&theme=732ENUzD&theme=7Gm4zZH2&theme=7I-8wtDs&theme=CqkYRPgo&theme=XmG-eMj1&theme=114dvEWt&theme=cMhalHMD&theme=gv6S2LZd&theme=Ti0lJK_n" />
              }
              className="bg-neutral-900 text-white hover:bg-neutral-800"
            >
              View Full Dataset Collection
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-left">Data-Informed Cultural Policy and Community Planning</h2>

          <div className="w-full">
            <Image
              src="/assets/images/culture_community.jpeg"
              alt="people in art battle"
              width={1200}
              height={400}
              className="w-full h-48 md:h-72 lg:h-96 object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>

          <div className="flex flex-row gap-8">
            <div className="flex-1">
              <p className="text-sm leading-relaxed">
                Consider a project involving a provincial agency tasked with revitalizing a heritage district in a rapidly developing urban area, with the goal
                to enhance public spaces through contemporary artistic interventions while preserving the district&apos;s historical and cultural identity. The
                agency aimed to ensure that redevelopment efforts reflected local values and engaged the community meaningfully.
              </p>
            </div>
            <div className="flex-2">
              <p className="text-sm font-semibold leading-relaxed mb-4">
                To inform its strategy, the agency could use the CCDC to discover and combine relevant datasets, including:
              </p>
              <ul className="list-disc list-outside pl-5 leading-relaxed space-y-2 text-sm">
                <li className="m-0 leading-snug">Cultural participation data to understand community engagement patterns.</li>
                <li className="m-0 leading-snug">Collections data from local museums and galleries to map existing cultural assets.</li>
                <li className="m-0 leading-snug">Demographic and mobility data to assess neighbourhood change and population diversity.</li>
                <li className="m-0 leading-snug">Community-based datasets documenting local histories, artistic practices, and public space use.</li>
              </ul>
            </div>
          </div>

          <p className="text-sm leading-relaxed">
            With these insights, policymakers could identify areas where cultural and social investment would have the most impact, ensure that redevelopment
            efforts reflect local values, and strengthen partnerships between artists, planners, and residents. This use case illustrates how access to
            reliable, curated cultural data can enable governments and policymakers to design more inclusive, relevant, and sustainable community initiatives.
          </p>

          <div className="pt-4">
            <Button
              nativeButton={false}
              render={
                <Link href="/catalogue?theme=349Vqght&theme=ExHLaPQu&theme=7Gm4zZH2&theme=7I-8wtDs&theme=CqkYRPgo&theme=XmG-eMj1&theme=38DG7M0V&theme=f2IU3rId&theme=IGHT7t_I&theme=hHi5RfaV&theme=KYu070Ao&theme=XVBevwY5" />
              }
              className="bg-neutral-900 text-white hover:bg-neutral-800"
            >
              View Full Dataset Collection
            </Button>
          </div>
        </section>
      </div>

      <section className="w-full max-w-4xl px-8 flex flex-col items-center justify-center space-y-6 pt-20 pb-12">
        <p className="text-base leading-relaxed text-center max-w-3xl">
          Search across hundreds of datasets from Canada&apos;s cultural ecosystem. Use keywords, filters, or browse categories to find data relevant to your
          project. The search tools allow users to explore by categories or curated collections, offering structured access to cultural data across arts,
          heritage, education, and well-being sectors.
        </p>
        <Button nativeButton={false} render={<Link href="/catalogue" />} className="bg-neutral-900 text-white hover:bg-neutral-800">
          Explore The Entire CCDC Catalogue
        </Button>
      </section>
    </main>
  );
}
