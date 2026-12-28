import OpenAI from "openai";

let client;

const getOpenAIClient = () => {
  // 1. Update env variable name (optional, but recommended)
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  if (!client) {
    client = new OpenAI({
      apiKey: process.env.GEMINI_API_KEY,
      // 1. Add Gemini's OpenAI-compatible baseURL
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    });
  }

  return client;
};

export const generateBlogContent = async (topic) => {
  const openai = getOpenAIClient();

  const prompt = `Write a polished blog post in markdown.
Topic: ${topic}

Requirements:
- Write a compelling title and short introduction.
- Use clear section headings.
- Keep the tone professional and easy to read.
- Add practical insights and examples where relevant.
- End with a short conclusion.
- Return markdown only.`;

  // 2. Switch from responses.create to chat.completions.create
  const response = await openai.chat.completions.create({
    // 3. Use a Gemini model and the messages array format
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    messages: [{ role: "user", content: prompt }],
  });

  // 4. Read from choices[0].message.content instead of output_text
  return response.choices[0]?.message?.content?.trim() || "";
};