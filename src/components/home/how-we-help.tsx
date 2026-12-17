import Image from "next/image";

type Reason = {
  id: string;
  title: string;
  description: string;
  imgage: string;
};

const reasons: Reason[] = [
  {
    id: "reason-1",
    title: "Understand your audience",
    description:
      "Design events, exhibitions, and programs with confidence—backed by insights into participation trends, audience engagement, and community interests.",
    imgage: "/assets/images/audience.svg",
  },
  {
    id: "reason-2",
    title: "Make effective Decisions",
    description:
      "Access ready-to-use datasets that reveal national and regional patterns, helping you identify emerging priorities and strategic opportunities.",
    imgage: "/assets/images/effective.svg",
  },
  {
    id: "reason-3",
    title: "Strengthen funding applications",
    description:
      "Support your proposals and reports with credible data that demonstrates impact, need, engagement of diverse communities, and relevance to cultural policy and community outcomes.",
    imgage: "/assets/images/strengthen.svg",
  },
  {
    id: "reason-4",
    title: "Connect with data producers/owners",
    description: "Every dataset includes metadata and contact links, making collaboration, verification, and follow-up research more straightforward.",
    imgage: "/assets/images/connect.svg",
  },
  {
    id: "reason-5",
    title: "Access and understand relevant data driven research",
    description:
      "Academic, association, and consultant research datasets are identified by research projects and researchers, supporting collaboration and efficiency of efforts.",
    imgage: "/assets/images/data_driven.svg",
  },
  {
    id: "reason-6",
    title: "Copyright",
    description: "Identify copyright holders and ownership of cultural content, including Indigenous content.",
    imgage: "/assets/images/copyright.svg",
  },
];

function Card({ content }: { content: Reason }) {
  return (
    <div className="min-h-32 flex flex-row gap-2">
      <Image src={content.imgage} alt={content.title} width={86} height={86} />
      <div className="flex-1 flex flex-col gap-3 ml-4">
        <span className="font-semibold text-wrap">{content.title}</span>
        <p className="text-wrap text-base font-regular">{content.description}</p>
      </div>
    </div>
  );
}

export function HowWeHelp() {
  return (
    <div className="w-4xl h-fit grid grid-cols-2 gap-8 mx-auto my-10">
      {reasons.map((r) => (
        <Card key={r.id} content={r} />
      ))}
    </div>
  );
}
