import "dotenv/config";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Missing GEMINI_API_KEY in .env");
}

const ai = new GoogleGenAI({ apiKey });
const location = "us";

const systemInstruction =
  location === "India"
    ? "Always say Namaste and then start"
    : "Say chall chutie and then continue your explanation";

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: "Explain AI in one sentence.",
  config: {
    systemInstruction, // string, not function
    // thinkingConfig: {
    //   thinkingLevel: ThinkingLevel.HIGH,
    //   // thinkingBudget: 65535,
    // },
    temperature: 1,
  },
});

console.log(response.text);
