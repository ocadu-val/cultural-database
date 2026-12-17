"use server";

import { buildMetadataDoc } from "@/lib/tools/search-index";
import { db } from "@/server/db";
import { metadataTable } from "@/server/db/schema";
import { datasetsIndex, searchEngine } from "@/server/db/search";
import { auth } from "@clerk/nextjs/server";

type ProgressUpdate = {
  phase: "cleanup" | "indexing" | "complete" | "error";
  current?: number;
  total?: number;
  status: string;
  error?: string;
};

async function* reindexAllMetadataGenerator(): AsyncGenerator<ProgressUpdate, void, unknown> {
  try {
    // Check authentication
    const { isAuthenticated } = await auth();
    if (!isAuthenticated) {
      yield {
        phase: "error",
        status: "Unauthorized",
        error: "Authentication required",
      };
      return;
    }

    // Phase 1: Delete all documents from the index
    yield {
      phase: "cleanup",
      current: 0,
      total: 0,
      status: "Deleting all documents from Meilisearch index...",
    };

    const delteTask = await datasetsIndex.deleteAllDocuments();
    await searchEngine.tasks.waitForTask(delteTask);

    yield {
      phase: "cleanup",
      current: 1,
      total: 1,
      status: "All documents deleted. Starting re-indexing...",
    };

    // Phase 2: Re-index all entries
    const entries = await db.select({ id: metadataTable.id }).from(metadataTable);

    yield {
      phase: "indexing",
      current: 0,
      total: entries.length,
      status: `Found ${entries.length} entries to index. Starting re-indexing...`,
    };

    let indexedCount = 0;
    const batchSize = 5;
    const batch: Awaited<ReturnType<typeof buildMetadataDoc>>[] = [];

    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      const doc = await buildMetadataDoc(entry.id);

      if (doc) {
        batch.push(doc);
      }

      // Send batch when it reaches batchSize or we're at the last entry
      if (batch.length >= batchSize || i === entries.length - 1) {
        if (batch.length > 0) {
          // Filter out any null values (shouldn't happen, but TypeScript needs this)
          const validBatch = batch.filter((doc): doc is NonNullable<typeof doc> => doc !== null);
          await datasetsIndex.addDocuments(validBatch);
          indexedCount += validBatch.length;
          batch.length = 0; // Clear the batch array
        }
      }

      yield {
        phase: "indexing",
        current: indexedCount,
        total: entries.length,
        status: `Indexed ${indexedCount} of ${entries.length} entries...`,
      };
    }

    yield {
      phase: "complete",
      current: indexedCount,
      total: entries.length,
      status: `Re-indexing complete! Successfully indexed ${indexedCount} of ${entries.length} entries.`,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
    yield {
      phase: "error",
      status: "An error occurred during re-indexing",
      error: errorMessage,
    };
  }
}

export async function reindexAllMetadata(): Promise<ReadableStream<Uint8Array>> {
  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      try {
        const generator = reindexAllMetadataGenerator();
        for await (const update of generator) {
          const data = JSON.stringify(update) + "\n";
          controller.enqueue(encoder.encode(data));

          // Stop if we've completed or errored
          if (update.phase === "complete" || update.phase === "error") {
            controller.close();
            return;
          }
        }
        controller.close();
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
        const errorUpdate: ProgressUpdate = {
          phase: "error",
          status: "Stream error",
          error: errorMessage,
        };
        controller.enqueue(encoder.encode(JSON.stringify(errorUpdate) + "\n"));
        controller.close();
      }
    },
  });
}
