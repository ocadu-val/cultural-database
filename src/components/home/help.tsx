import Link from "next/link";
import { Button } from "../ui/button";

export function Help() {
  return (
    <div className="w-4xl xl:w-6xl flex flex-col xl:flex-row gap-8 mb-10">
      <div className="flex flex-col gap-6 justify-between flex-1">
        <h4 className="text-2xl font-semibold">Need help finding the right data?</h4>
        <p>
          Our research team can help you locate datasets most relevant to your specific topic, region, or need. We provide curated search support through our
          Data Discovery Concierge{" "}
        </p>
        <Button nativeButton={false} render={<Link href="/concierge" />}>
          Learn More
        </Button>
      </div>
      <div className="flex flex-col gap-6 justify-between flex-1">
        <h4 className="text-2xl font-semibold">Contribute to Canada&apos;s Cultural Data Network</h4>
        <p>
          Do you manage or produce cultural data? You can suggest a dataset for inclusion in the CCDC, where all submissions are reviewed by our team prior to
          inclusion. Your contribution supports knowledge sharing, visibility, and collaboration across Canada&apos;s cultural and research communities.
        </p>
        <Button nativeButton={false} render={<Link href="https://forms.office.com/r/YnDhsFu2Fy" target="_blank" />}>
          Add your dataset
        </Button>
      </div>
    </div>
  );
}
