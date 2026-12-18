import "dotenv/config";
import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbedding } from "./createEmbedding.js";
import { storeEmbedding } from "./storeEmbedding.js";
import { retrieveChunks } from "./retrieveChunks.js";
const filePath = "./src/docs/sam.txt";

const rawText = await loadDocument(filePath);
const chunks = chunkDocument(rawText);
const embedding = await createEmbedding(chunks);
const storeEmbeddings=await storeEmbedding(chunks,embedding);
const query="Where and when does sam alton born";``

const relevantChunk= await retrieveChunks(embedding[0].values,query);


console.log(relevantChunk
);