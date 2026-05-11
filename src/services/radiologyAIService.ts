import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const analyzeRadiograph = async (imageFile: File | string, type: string) => {
  try {
    const prompt = `You are a specialized AI Radiologist. Analyze this ${type} scan. 
    Provide:
    1. Key Findings (3-4 points)
    2. Initial Suggestion (Diagnosis)
    3. Recommended Next Steps.
    
    If no image is provided, generate a simulated analysis for an ${type} scan showing common pathologies related to the context of a general checkup.
    Respond in Indonesian language.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    return response.text || "Hasil analisis tidak dapat dihasilkan.";
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return "Maaf, sistem AI sedang mengalami gangguan. Harap hubungi Dokter Spesialis secara langsung.";
  }
};
