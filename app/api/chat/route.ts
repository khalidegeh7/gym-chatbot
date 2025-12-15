import { NextResponse } from "next/server";
import { getGymData } from "@/lib/gymData";
import OpenAI from "openai";

// Initialize OpenAI client with your API key from .env.local
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  // 1. Get the user message from frontend
  const { message } = await req.json();

  // 2. Load your gym data from gym.json
  const gymData = getGymData();

  // 3. Build prompt for the AI
  const prompt = `
You are a gym assistant for a fitness company.

Rules:
- You MUST only answer using the data provided below
- If the question is not related to this gym, politely say:
  "I can only help with questions about our gym, classes, trainers, or memberships."
- If the answer is not found in the data, say:
  "Sorry, I don’t have that information."

Gym data:
${JSON.stringify(gymData)}

User question:
${message}
`;

  // 4. Send the prompt to OpenAI
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 300,
  });

  // 5. Extract AI's answer
  const answer = response.choices[0].message?.content;

  // 6. Return answer to frontend
  return NextResponse.json({ answer });
}
