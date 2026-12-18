import { GoogleGenAI } from "@google/genai";

export async function createEmbedding(chunks) {

    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const response = await ai.models.embedContent({
        model: 'gemini-embedding-001',
        contents: chunks,
    });

    console.log(response.embeddings);
    return response.embeddings;
}

