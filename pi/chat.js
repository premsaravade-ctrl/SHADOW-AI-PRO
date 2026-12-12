
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const message = req.body?.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    if (message.length > 10000) {
      return res.status(400).json({
        error: "Message is too long"
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: `
        You are SHADOW AI PRO, a helpful multilingual AI assistant.
        Reply in the user's language.
        Help with coding, education, writing and technology.
        For cybersecurity, teach legal and authorized defensive
        security only. Never assist unauthorized access.
        Be accurate, friendly and clear.
      `,
      input: message
    });

    return res.status(200).json({
      reply: response.output_text || "No response generated."
    });

  } catch (error) {
    console.error("SHADOW API error:", error.message);
    return res.status(500).json({
      error: "AI service error. Check server configuration."
    });
  }
}
