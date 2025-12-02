import { GoogleGenAI } from "@google/genai";

/**
 * Generates content using the Gemini API.
 * Uses the 'gemini-2.5-flash' model for speed and efficiency in a training context.
 */
export const generateAIResponse = async (
  prompt: string, 
  systemInstruction?: string
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing. Please check your configuration.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        // Temperature controls randomness. 0.7 is a good balance for creative yet coherent responses.
        temperature: 0.7, 
      }
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to get response from AI. Please try again.");
  }
};