
import { GoogleGenAI, Type } from "@google/genai";

// Use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSemanticInsights = async (query: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is asking about a video. 
      Context of video concepts: ${context}
      User Query: ${query}
      Provide a concise, expert insight and suggest relevant timestamps in seconds if applicable.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insight: { type: Type.STRING },
            references: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timestamp: { type: Type.NUMBER },
                  label: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    // Access the .text property directly and trim whitespace before parsing
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { insight: "Unable to process semantic request at this time.", references: [] };
  }
};
