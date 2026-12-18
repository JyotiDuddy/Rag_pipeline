import "dotenv/config";
import { createEmbedding } from "./createEmbedding.js";
import { retrieveChunk } from "./retriveDocument.js";
import { generateAnswer } from "./generateAnswer.js";
const query = "when and where the sam born and what is his age";

const embedding = await createEmbedding([query]);
const chunks = await retrieveChunk(embedding);
const answer = await generateAnswer(query, chunks);
console.log("\nAnswer:\n", answer);

console.log(chunks);