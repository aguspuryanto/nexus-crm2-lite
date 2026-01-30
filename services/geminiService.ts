
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketingContent = async (topic: string, channel: 'Email' | 'WhatsApp') => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a professional marketing ${channel} for NexusCRM Pro about: ${topic}. Keep it concise and persuasive.`,
  });
  return response.text;
};

export const summarizeLead = async (leadDetails: any) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Summarize this lead and provide a quick strategy to close the deal: ${JSON.stringify(leadDetails)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          strategy: { type: Type.STRING },
          priority: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] }
        },
        required: ["summary", "strategy", "priority"]
      }
    }
  });
  return JSON.parse(response.text);
};
