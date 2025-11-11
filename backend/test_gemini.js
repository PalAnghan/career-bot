import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("❌ GEMINI_API_KEY missing");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function run() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent("Hello from test. Suggest an AI career path.");
    const text = result.response.text();
    console.log("✅ Reply:", text);
  } catch (err) {
    console.error("❌ Error:", err.message);
    console.dir(err, { depth: null });
  }
}

run();
    