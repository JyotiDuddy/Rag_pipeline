import { GoogleGenAI } from "@google/genai";

export async function generateAnswer(query, chunks) {
  const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
  });

  const context = chunks.join("\n\n");

  const prompt = `
Answer the question using ONLY the context below. If the answer is not in the context, say "I don't have enough information."

Context:
${context}

Question:
${query}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  return response.text;
}
