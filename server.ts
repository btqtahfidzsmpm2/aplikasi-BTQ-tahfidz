import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// AI endpoint for generating weekly report analysis & motivation for student
app.post("/api/ai/generate-insights", async (req, res) => {
  try {
    const { studentName, className, btqLogs, tahfidzLogs } = req.body;

    const prompt = `
Anda adalah seorang Guru Pembina BTQ dan Tahfidz di SMP Muhammadiyah 2. 
Berikan evaluasi perkembangan, motivasi Islami yang menyejukkan hati (disertai nasihat bijak), dan saran peningkatan untuk siswa berikut:
Nama Siswa: ${studentName}
Kelas: ${className}

Data BTQ (Baca Tulis Al-Qur'an / Iqro / Al-Quran):
${JSON.stringify(btqLogs || [])}

Data Tahfidz (Hafalan Al-Quran):
${JSON.stringify(tahfidzLogs || [])}

Berikan output dalam format JSON dengan struktur berikut:
{
  "summary": "Ringkasan kemajuan bacaan dan hafalan siswa secara objektif.",
  "strengths": "Poin kelebihan atau konsistensi positif siswa.",
  "areasForImprovement": "Bagian yang perlu ditingkatkan (misal: tajwid, makhraj, kelancaran hafalan).",
  "encouragement": "Pesan motivasi Islami khusus untuk siswa dan orang tua agar makin semangat murojaah.",
  "teacherAdvice": "Saran praktis untuk orang tua di rumah."
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "Anda adalah pembina Tahfidz & BTQ sekolah Islam yang bijak, suportif, dan profesional.",
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json(data);
  } catch (error: any) {
    console.error("AI Insights Error:", error);
    res.status(500).json({
      error: error.message || "Gagal menghasilkan analisis AI",
      summary: "Evaluasi belum dapat diproses saat ini. Tetap semangat belajar Al-Quran!",
      strengths: "Anak rajin mengikuti setoran harian.",
      areasForImprovement: "Perlu latihan murajaah rutin di rumah.",
      encouragement: "Sebaik-baik kalian adalah yang belajar Al-Quran dan mengajarkannya (HR. Bukhari).",
      teacherAdvice: "Dampingi ananda membaca Al-Quran 10 menit setiap malam."
    });
  }
});

// AI endpoint for AI consultation chat
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, context } = req.body;

    const systemPrompt = `Anda adalah Asisten Virtual AI untuk Guru dan Orang Tua di SMP Muhammadiyah 2 untuk program BTQ dan Tahfidz. Berikan saran yang santun, islami, edukatif, dan solutif dalam bahasa Indonesia. Konteks saat ini: ${context || 'Umum'}`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: message,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    res.json({ reply: response.text || "Maaf, silakan coba beberapa saat lagi." });
  } catch (error: any) {
    console.error("AI Chat Error:", error);
    res.status(500).json({ reply: "Maaf, layanan AI sedang sibuk. Silakan coba lagi." });
  }
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction) {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
