// test_gemini_cjs.js (CommonJS)
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

(async () => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("GEMINI_API_KEY not set");

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent("Hello from test - please reply short.");
    console.log("=== RAW RESULT ===");
    console.dir(result, { depth: null });

    if (result?.response?.text) {
      console.log("Response text():", result.response.text());
    } else if (result?.outputText) {
      console.log("outputText:", result.outputText);
    } else {
      console.log("Inspect raw result for text field.");
    }
  } catch (err) {
    console.error("=== GEMINI ERROR ===");
    console.error(err?.message ?? err);
    console.dir(err, { depth: null });
  }
})();
