import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type StorySchema = {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  alternateColor?: boolean;
};

const stories: StorySchema[] = [
  {
    id: "story-1",
    title: "Grants & Funding",
    description: "Access datasets on arts funding, cultural investment, sponsorship, and grants.",
    image: "",
    url: "/catalogue?page=1&theme=5ofzhk6P&theme=Y8-dPYZs&theme=JZoyBcmJ&theme=tUY4D6ju&theme=RC24SaeH&theme=H0tKDbGb&theme=EQ6b6sXQ",
  },
  {
    id: "story-2",
    title: "Indigenous Knowledge & Communities",
    description: "Explore datasets rooted in Indigenous governance, cultural stewardship, and community-led data.",
    image: "",
    url: "/catalogue?page=1&theme=3DmqOrzB&theme=bDzGQ_8p&theme=BWptmsuE&theme=Esd0t9J7&theme=h0rWodm_&theme=i6jvFeyl&theme=KqbsDuA5&theme=R7l0MDzg",
    alternateColor: true,
  },
  {
    id: "story-3",
    title: "Culture & Wellbeing:",
    description: "Discover research linking cultural participation with social connection, health, and wellbeing.",
    image: "",
    url: "/catalogue?page=1&theme=0KX6irGK&theme=17BOqIL2&theme=mQzRGzEd&theme=RGTbc7pB&theme=To1ZnLM2",
  },
];

function Story({ story }: { story: StorySchema }) {
  return (
    <Card className={cn("bg-emerald-400 justify-between", { "bg-gray-200": story.alternateColor })}>
      <CardContent className="min-h-32 relative">
        <ArrowUpRight size={42} className="absolute right-4 -top-2" />
      </CardContent>
      <CardHeader className="items-end">
        <CardTitle className="hover:underline font-semibold text-2xl">
          <Link href={story.url}>{story.title}</Link>
        </CardTitle>
        <CardDescription className="text-gray-900 text-lg">{story.description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

export function Stories() {
  return (
    <div className="w-3/4 xl:w-2/3 inline-grid grid-cols-3 gap-8 mx-auto">
      {stories.map((s) => (
        <Story key={`${s.id}`} story={s} />
      ))}
    </div>
  );
}
