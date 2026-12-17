import { getBadges } from "@/server/queries/getBadges";
import { Badge } from "@/components/ui/badge";
import { Dash } from "./value";

const MICRO_LABEL = "text-[0.6875rem] font-semibold tracking-[0.09em] text-muted-foreground uppercase";

export default async function Badges({ slug }: { slug: string }) {
  const data = await getBadges(slug);
  const themes = data.themes.filter((theme) => Boolean(theme.name));
  const languages = data.languages.filter((language) => Boolean(language.name));

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className={MICRO_LABEL}>Themes</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {themes.length === 0 ? (
            <Dash />
          ) : (
            themes.map((theme) => (
              <Badge key={theme.slug ?? theme.name} variant="secondary" className="h-6 px-2.5">
                {theme.name}
              </Badge>
            ))
          )}
        </div>
      </div>

      <div>
        <p className={MICRO_LABEL}>Languages</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {languages.length === 0 ? (
            <Dash />
          ) : (
            languages.map((language) => (
              <Badge key={language.slug ?? language.name} variant="outline">
                {language.name}
              </Badge>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
