export default function UserGuidePage() {
  return (
    <main className="w-full min-h-full flex-1 flex flex-col items-center bg-white py-16">
      <section className="w-full max-w-4xl px-8 space-y-20 mb-20">
        <h1 className="text-5xl font-bold mb-6 text-center">Help & User guide</h1>
      </section>

      <section className="w-full max-w-4xl px-8 space-y-20 mb-20">
        <h2 className="text-3xl font-bold mb-6 text-center">How we use submissions</h2>
        <p className="text-center mb-4">
          Every dataset suggestion helps strengthen the Canadian Cultural Data Catalogue (CCDC) by improving access to information about Canada&apos;s cultural
          life. Once a submission is received, our research team verifies, classifies, and publishes metadata describing the dataset.
        </p>
        <p className="text-center">
          The CCDC does not host or reproduce the dataset itself. Instead, we catalogue descriptive information (metadata) that connects users to the rightful
          data owner or access point. This approach ensures transparency, respect for ownership, and long-term sustainability.
        </p>

        <h3 className="text-xl font-bold mb-6">Our Process</h3>
        <ol className="list-decimal list-outside">
          <li className="mb-2 leading-snug">
            Review and Validation <br />
            Each submission is reviewed to ensure that it meets the definition of a cultural dataset and includes the necessary descriptive information.
          </li>
          <li className="mb-2 leading-snug">
            Verification and Follow-Up <br />
            If clarification is needed—particularly regarding data ownership, Indigenous governance, or access conditions—the team will contact the contributor.
          </li>
          <li className="mb-2 leading-snug">
            Metadata Structuring <br />
            The dataset is described using the CCDC Metadata Schema, ensuring standardization, interoperability, and clarity.
          </li>
          <li className="mb-2 leading-snug">
            Taxonomy Tagging <br />
            The dataset is then classified under one or more categories using the Cultural Taxonomy, linking it to related cultural sectors and practices.
          </li>
          <li className="mb-2 leading-snug">
            Ethical and Governance Review <br />
            If a dataset includes Indigenous knowledge or community-held information, we apply OCAP® and CARE principles. Community consent and attribution are
            required before inclusion.
          </li>
          <li className="mb-2 leading-snug">
            Catalogue Integration and Notification <br />
            Once the record is ready, the contributor receives an email confirming publication and a direct link to the dataset entry in the catalogue.
          </li>
        </ol>

        <h3 className="text-xl font-bold mb-6">Limitations and Disclaimers</h3>
        <ul className="list-disc list-outside">
          <li className="mb-2 leading-snug">
            No Data Hosting or Redistribution <br /> The CCDC does not store or distribute the data itself. It provides descriptive information and directs
            users to the dataset owner&apos;s website or access portal.
          </li>
          <li className="mb-2 leading-snug">
            Accuracy and Completeness <br /> Every effort is made to ensure that metadata is accurate and up to date. However, since datasets are maintained by
            their respective owners, the CCDC cannot guarantee data accuracy, currency, or continued availability.
          </li>
          <li className="mb-2 leading-snug">
            Copyright and Ownership <br /> All datasets listed remain the intellectual property of their respective creators or custodians. Inclusion in the
            CCDC does not transfer or imply any ownership, rights, or endorsement by the CCDC.
          </li>
          <li className="mb-2 leading-snug">
            Access and Licensing <br /> Dataset access and licensing conditions are determined solely by the data owner. Users are responsible for reviewing and
            complying with those terms before downloading, redistributing, or using the data.
          </li>
          <li className="mb-2 leading-snug">
            Indigenous and Community Data <br /> The CCDC respects Indigenous data sovereignty. Records that include Indigenous content or knowledge are listed
            only with appropriate permissions. Some datasets may remain partially described or withheld if full consent cannot be confirmed.
          </li>
          <li className="mb-2 leading-snug">
            Liability <br /> The CCDC provides this catalogue as a public informational resource. We cannot be held responsible for any direct or indirect
            damages arising from the use, interpretation, or redistribution of listed datasets.
          </li>
        </ul>
      </section>
      <section className="w-full max-w-4xl px-8 space-y-20 mb-20">
        <h2 className="text-3xl font-bold mb-6 text-center">Metadata Schema</h2>
        <p className="text-center mb-4">
          The CCDC Metadata Schema defines how datasets are described, ensuring consistency, transparency, and interoperability. It is informed by established
          frameworks including Dublin Core, ISO 19115, DataCite, and University of Toronto Metadata Maturity Paper, while embedding OCAP®, CARE, and FAIR
          principles. This schema supports both technical precision and cultural sensitivity. It enables researchers, policymakers, and cultural practitioners
          to find, evaluate, and responsibly reuse datasets
        </p>

        <h3 className="text-xl font-bold mb-6">Schema Structure</h3>

        <p className="mb-4">Each dataset record includes seven metadata components:</p>

        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">1. Content</h4>
          <p className="mb-4">Describes what the dataset contains and how it is structured.</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Fields: Dataset title, description, keywords, data type, format, theme, language, and cultural categories.</li>
            <li className="mb-2 leading-snug">Purpose: To clarify the dataset&apos;s subject and scope.</li>
            <li className="mb-2 leading-snug">
              Example: “Arts Participation Survey — 2022 (Statistics Canada): Cross-sectional data on attendance and engagement with cultural events.”
            </li>
          </ul>
        </div>
        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">2. Ownership</h4>
          <p className="mb-4">Identifies who created, funds, or maintains the dataset.</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Fields: Data owner, host organization, commissioning body, and institutional type.</li>
            <li className="mb-2 leading-snug">Example: “Owner: Heritage Canada; Commissioned by: Department of Canadian Heritage.”</li>
            <li className="mb-2 leading-snug">
              Special Field: Indigenous Community Permission — indicates whether explicit community consent has been obtained.
            </li>
          </ul>
        </div>
        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">3. Provenance</h4>
          <p className="mb-4">Captures when and how the dataset was developed and maintained..</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Fields: Creation date, last updated date, update frequency, and version history.</li>
            <li className="mb-2 leading-snug">Purpose: Provides transparency about data timeliness and reliability.</li>
          </ul>
        </div>
        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">4. Temporal and Geospatial Scope</h4>
          <p className="mb-4">Defines the dataset&apos;s coverage in time and space.</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">
              Fields: Geographic coverage (national, provincial, local, or Indigenous territory), valid from/to, and collection frequency.
            </li>
            <li className="mb-2 leading-snug">Example: “Coverage: Newfoundland and Labrador; Valid from 2018 to present.”</li>
          </ul>
        </div>
        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">5. Contact</h4>
          <p className="mb-4">Lists individuals or organizations responsible for dataset maintenance or inquiries.</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Fields: Contact name, position, organization, email, and role (e.g., curator, archivist, analyst).</li>
            <li className="mb-2 leading-snug">Purpose: Supports collaboration and knowledge-sharing between institutions.</li>
          </ul>
        </div>
        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">6. Access and License</h4>
          <p className="mb-4">Specifies how users can obtain and use the dataset.</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Fields: Access type (open, restricted, membership-based, physical), URL, license type, and user guide link.</li>
            <li className="mb-2 leading-snug">Purpose: To clarify permissions, restrictions, and conditions of use.</li>
          </ul>
        </div>
        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">7. Citation Network (In Development)</h4>
          <p className="mb-4">Maps relationships between datasets to trace how cultural data is reused or influences new research.</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Fields: Related dataset IDs, references, and citations.</li>
            <li className="mb-2 leading-snug">Purpose: To visualize the ecosystem of cultural data production and reuse.</li>
          </ul>
        </div>

        <h3 className="text-xl font-bold mb-6">Standards and Interoperability</h3>

        <p className="mb-4">
          The metadata schema is designed for integration with other open data ecosystems and cultural repositories, enabling export in common formats such as
          DCAT-AP, JSON-LD, and CSV. Each record includes a Source of Specification, citing where definitions originate (e.g., UNESCO, Statistics Canada, CADAC,
          or internal CCDC schema).
        </p>
        <p className="mb-4">The schema is regularly reviewed and updated to reflect emerging metadata standards and community feedback.</p>
      </section>
      <section className="w-full max-w-4xl px-8 space-y-20 mb-20">
        <h2 className="text-3xl font-bold mb-6 text-center">Cultural Taxonomy</h2>
        <p className="mb-4">
          The CCDC Cultural Taxonomy organizes datasets into meaningful categories that mirror Canada&apos;s cultural diversity. It synthesizes frameworks from:
        </p>

        <ul className="ml-4 list-disc list-outside mb-4">
          <li className="mb-2 leading-snug">UNESCO&apos;s Framework for Cultural Statistics (FCS)</li>
          <li className="mb-2 leading-snug">Statistics Canada&apos;s CFCS</li>
          <li className="mb-2 leading-snug">Québec&apos;s QCCACS</li>
          <li className="mb-2 leading-snug">CADAC (Canadian Arts Data)</li>
          <li className="mb-2 leading-snug">Canada Council for the Arts — Fields of Practice</li>
        </ul>
        <p className="mb-10">This unified taxonomy ensures consistency across institutional, statistical, and community-driven cultural data.</p>

        <h3 className="text-xl font-bold mb-6">Taxonomy Structure</h3>

        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">1. Cultural Category</h4>
          <p className="mb-4">Represent the primary fields of cultural expression:</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Performing Arts</li>
            <li className="mb-2 leading-snug">Film and Audiovisual</li>
            <li className="mb-2 leading-snug">Visual and Applied Arts</li>
            <li className="mb-2 leading-snug">Written and Published Works</li>
            <li className="mb-2 leading-snug">Heritage, Libraries, and Archives</li>
            <li className="mb-2 leading-snug">Digital and Media Arts</li>
            <li className="mb-2 leading-snug">Indigenous, Community, and Disability Arts</li>
          </ul>
          <p className="mt-4">Each category includes subcategories (e.g., Performing Arts → Theatre, Dance, Music) to allow detailed classification.</p>
        </div>

        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">2. Transversal Category</h4>
          <p className="mb-4">Capture the systems that enable or support cultural activity:</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Governance, Funding, and Support</li>
            <li className="mb-2 leading-snug">Education and Training</li>
            <li className="mb-2 leading-snug">Archiving and Preservation</li>
            <li className="mb-2 leading-snug">Cultural Infrastructure and Materials</li>
          </ul>
        </div>

        <div className="mb-8">
          <h4 className="text-lg font-bold mb-2">3. Related Category</h4>
          <p className="mb-4">Represent fields that intersect with culture:</p>
          <ul className="ml-4 list-disc list-outside">
            <li className="mb-2 leading-snug">Tourism and Cultural Tourism</li>
            <li className="mb-2 leading-snug">Sports and Recreation</li>
          </ul>
        </div>

        <h3 className="text-xl font-bold mb-6">Hierarchical and Cross-Category Design</h3>

        <p className="mb-4">The taxonomy uses a logic-tree structure that supports both hierarchical navigation and associative cross-links:</p>

        <ul className="ml-4 list-disc list-outside mb-8">
          <li className="mb-2 leading-snug">Datasets can belong to multiple categories if they intersect (e.g., Heritage and Tourism).</li>
          <li className="mb-2 leading-snug">
            &quot;Is-a&quot; relationships preserve clarity for searching and filtering, while associative links support multidisciplinary analysis.
          </li>
        </ul>

        <h3 className="text-xl font-bold mb-4">Themes (Metadata Layer)</h3>
        <p className="mb-4">
          As part of our effort to build an inclusive and adaptable cultural taxonomy, the CCDC includes Themes as a dedicated metadata field.
        </p>
        <p className="mb-4">
          Themes are currently applied to enable more granular categorization of datasets. They are derived from the dataset&apos;s own description and
          contextual information and function in a manner similar to a tagging system. This approach allows datasets to be described in ways that extend beyond
          fixed cultural categories, supporting nuance, specificity, and evolving cultural contexts.
        </p>
        <p className="mb-4">
          In future phases of the platform, when users are able to submit datasets directly, Themes will allow contributors to describe their datasets more
          precisely, particularly in cases where existing cultural taxonomy categories may not fully or accurately represent the dataset&apos;s content.
        </p>
        <p className="mb-8">
          All user-submitted Themes will be reviewed by the CCDC team. Validated Themes may inform future refinements to the taxonomy, supporting the
          development of a more inclusive, responsive, and community-informed classification structure while maintaining overall consistency and clarity.
        </p>

        <h3 className="text-xl font-bold mb-4">Inclusivity and Indigenous Representation</h3>
        <p className="mb-8">
          The taxonomy explicitly recognizes Indigenous cultural practices, community-led arts, and traditional knowledge systems as integral cultural
          categories.
          <br />
          Datasets referencing Indigenous knowledge activities are classified under both Cultural Categories and Transversal Categories to highlight governance,
          sovereignty, and data stewardship.
        </p>

        <h3 className="text-xl font-bold mb-4">Future Development</h3>
        <p className="mb-2">
          The taxonomy will evolve alongside user contributions, partner feedback, and new frameworks emerging from Canada&apos;s cultural policy ecosystem.
        </p>
      </section>
    </main>
  );
}
