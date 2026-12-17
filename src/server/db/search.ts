import { Meilisearch } from "meilisearch";
import { env } from "@/env";
import { Dataset } from "@/lib/types/dataset";

const searchEngine = new Meilisearch({
  host: env.MEILISEARCH_URL,
  apiKey: env.MEILISEARCH_KEY,
});

const datasetsIndex = searchEngine.index<Dataset>("datasets");

const leads = searchEngine.index("leads");

export { searchEngine, datasetsIndex, leads };
