import { QdrantClient } from "@qdrant/js-client-rest";

export async function retrieveChunk(embedding) {
  const client = new QdrantClient({
    url: process.env.CLUSTER_ENDPOINT,
    apiKey: process.env.API_KEY,
  });

  const response = await client.query("alex", {
    query: embedding[0].values,
    limit: 3,
    with_payload: true,
  });

  const relevantChunks = response.points.map((item) => item.payload.text);
  return relevantChunks;
}
