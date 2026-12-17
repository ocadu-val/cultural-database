import { getContact } from "@/server/queries/getContact";
import { Field } from "../content/field";
import { Dash, LinkValue, TextValue } from "./value";

export default async function Contact({ slug }: { slug: string }) {
  const data = await getContact(slug);
  const urls = data?.url?.filter(Boolean) ?? [];

  return (
    <>
      <Field label="Contact name">
        <TextValue value={data?.name} />
      </Field>
      <Field label="Contact type">
        <TextValue value={data?.type} />
      </Field>
      <Field label="Email">
        {data?.email ? (
          <a
            href={`mailto:${data.email}`}
            className="font-medium underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            {data.email}
          </a>
        ) : (
          <Dash />
        )}
      </Field>
      <Field label="Phone">
        {data?.phone ? (
          <a
            href={`tel:${data.phone}`}
            className="font-medium underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            {data.phone}
          </a>
        ) : (
          <Dash />
        )}
      </Field>
      <Field label="Contact links">
        {urls.length === 0 ? (
          <Dash />
        ) : (
          <ul className="flex flex-col gap-1">
            {urls.map((url) => (
              <li key={url}>
                <LinkValue href={url} />
              </li>
            ))}
          </ul>
        )}
      </Field>
    </>
  );
}
