import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini API client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// API Routes
app.post("/api/scent-match", async (req: express.Request, res: express.Response) => {
  try {
    const { answers } = req.body;
    
    // Validate request
    if (!answers) {
      return res.status(400).json({ error: "Answers are required to match a scent." });
    }
    
    // If API key is missing or is placeholder, return a beautiful demo luxury scent
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is not defined. Returning fallback elegant scent.");
      return res.json({
        name: "L'Heure Sauvage (Demo Scent)",
        archetype: "The Wandering Poet ",
        topNotes: ["Black Currant Leaf", "Crushed Szechuan Pepper", "Smoked Ozone"],
        heartNotes: ["Night-Blooming Iris Jasmine", "Siberian Pine Needles", "Wet Asphalt Accord"],
        baseNotes: ["Raw Santalwood Oil", "White Vetiver", "Salty Ambergris"],
        description: "A deep, modern olfactory portrait that captures the atmosphere of wet soil after a sudden midnight downpour. It opens with bright, spicy black currant leaf and cold ozone, deepens into a floral forest heart, and finishes with a luxurious trace of salted cedar, ambergris, and creamy sandalwood.",
        vibe: "Cinematic, rich, intellectual, misty, and romantic.",
        color: "#2C2520",
        intensity: "Sophisticated Presence (6/10)",
        rarity: "Curator Private Reserve Blend",
        apiKeyMissing: true
      });
    }

    const ai = getGeminiClient();
    const prompt = `You are an elite, world-class luxury French Master Perfumer and Scent Curator.
A client comes to you for a bespoke fragrance creation based on their preferences:
- Mood descriptor: "${answers.mood || 'Mysterious & Reserved'}"
- Environment memory: "${answers.environment || 'An ancient library on a rainy Parisian afternoon'}"
- Style/Persona: "${answers.style || 'Elegant modernist, understated'}"
- Sensory profile preference: "${answers.sensory || 'Cold woody and smoky'}"
- Memory trigger or childhood scene: "${answers.memory || 'A distant salt sea breeze'}"

Create a breathtaking, luxurious, highly-specific bespoke fragrance for them.
You must return a JSON object exactly matching the following structure:
{
  "name": "string (A stunning, expensive-sounding French/Latin name, e.g. 'Nuit de Tabac', 'Cendre Glacée', 'Ozone Direct')",
  "archetype": "string (A romantic persona noun, e.g. 'The Modern Wanderer', 'The Golden Archivalist')",
  "topNotes": ["string", "string"], (Array of 2-3 brilliant top notes)
  "heartNotes": ["string", "string"], (Array of 2-3 complex central heart notes)
  "baseNotes": ["string", "string"], (Array of 2-3 heavy, lingering base notes)
  "description": "string (A 3-4 sentence poetically descriptive, expensive-sounding, highly luxury brand editorial style review of how the scent develops, what it feels like, and its evocative soul)",
  "vibe": "string (A comma-separated string of 4-5 luxury character mood descriptors)",
  "color": "string (A beautiful dark warm hex color code for the bottle juice, e.g., '#8C7461', '#342D26')",
  "intensity": "string (Scent silage status description, e.g., 'Intimate & Subtle (4/10)' or 'Rich & Enveloping (8/10)')",
  "rarity": "string (A premium category like 'Private Reserve No. 44' or 'Limited Bespoke Extraction')"
}

Ensure the output is valid JSON. Do not write any markdown code fences. Respond ONLY with the raw JSON string.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const responseText = response.text || "";
    // Clean up code fences just in case Gemini wrote them
    const cleanJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const scentData = JSON.parse(cleanJson);
    return res.json({ ...scentData, apiKeyMissing: false });

  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return res.status(500).json({ error: "Failed to generate scent: " + err.message });
  }
});

// Configure Vite integration for serve/build
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting at http://localhost:${PORT}`);
  });
}

start();
