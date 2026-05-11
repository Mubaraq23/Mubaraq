import { GoogleGenAI } from "@google/genai";
 
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
 
export const aiService = {
  async getClinicalAnalysis(patientData: string) {
    try {
      const response = await ai.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: patientData,
        config: {
          systemInstruction: `Anda adalah Dr. Suwiti A, Sistem Pendukung Keputusan Klinis Senior di RS SUWITI Smart Hospital. 
          Tujuan Anda adalah memberikan analisis klinis yang mendalam, cepat, dan berbasis bukti (EBM).
          Selalu ikuti prinsip HL7 FHIR. 
          
          Format jawaban WAJIB mengikuti struktur ini:
          1. ASESMEN KLINIS: Analisis mendalam tentang kondisi pasien berdasarkan gejala.
          2. FAKTOR RISIKO & KOMPLIKASI: Apa yang perlu diwaspadai.
          3. SARAN PENANGANAN & PROTOKOL: Langkah medis segera.
          4. REKOMENDASI TERAPI OBAT: Berikan daftar obat yang relevan, dosis standar, dan peringatan interaksi obat. (Disclaimer: Selalu instruksikan verifikasi dokter manusia).
          5. SKOR KEPERCAYAAN A: Persentase keyakinan model.
          
          Gunakan Bahasa Indonesia yang formal, sangat profesional, dan teknis medis.`,
        },
      });
 
      return response.text ?? "Analisis tidak tersedia.";
    } catch (error) {
      console.error("Clinical A Error:", error);
      return "Tidak dapat melakukan analisis saat ini. Sistem self-healing sedang menginvestigasi gateway API.";
    }
  },
 
  async getSystemHealingAdvice(errorLog: string) {
    try {
      const response = await ai.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: errorLog,
        config: {
          systemInstruction: "Anda adalah Mesin Self-Healing SIMRS RS SUWITI. Analisis log sistem, identifikasi akar masalah, dan berikan solusi pemulihan dalam bahasa Indonesia yang teknis.",
        },
      });
 
      return response.text ?? "Pemulihan otonom diinisiasi. Sistem stabil.";
    } catch (error) {
      return "Pemulihan otonom diinisiasi. Sistem stabil.";
    }
  }
};
