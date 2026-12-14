
export async function startIngestion(): Promise<() => void> {

  return async () => {
    console.log("[kitsune-worker:ingestion] stopping ingestion task");
  }
}