require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = 5050;

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("Error: .env file mein GEMINI_API_KEY nahi mili.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

const SYSTEM_PROMPT =
  "Tum ek helpful assistant ho. Jawab Roman Urdu mein do, chhota aur saaf.";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "Chatbot server chal raha hai" });
});

app.post("/chat", async (req, res) => {
  const message = (req.body.message || "").trim();

  if (!message) {
    return res.status(400).json({ error: "Message khali nahi ho sakta." });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: { systemInstruction: SYSTEM_PROMPT },
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error("Gemini error:", error.message);
    res.status(500).json({ error: "AI se jawab nahi mil saka." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});