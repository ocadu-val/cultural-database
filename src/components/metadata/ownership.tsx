import { getOwnership } from "@/server/queries/getOwnership";
import { Field } from "../content/field";
import { TextValue, YesNo } from "./value";

export default async function Ownership({ slug }: { slug: string }) {
  const data = await getOwnership(slug);

  return (
    <>
      <Field label="Database owner">
        <TextValue value={data?.owner} />
      </Field>
      <Field label="Entity type">
        <TextValue value={data?.orgType} />
      </Field>
      <Field label="Database host">
        <TextValue value={data?.host} />
      </Field>
      <Field label="Commissioning body">
        <TextValue value={data?.sponsor} />
      </Field>
      <Field label="Indigenous community permission">
        <YesNo value={data?.indigenousCommunityPermission} notable />
      </Field>
    </>
  );
}
