import { NextResponse } from "next/server";
import { getGymData } from "@/lib/gymData";
import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    // 1. Read user message from request body
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { answer: "Invalid message." },
        { status: 400 }
      );
    }

    // 2. Load gym data from local JSON
    const gymData = getGymData();

    // 3. System prompt (this is the IMPORTANT improvement)
    const systemPrompt = `
You are a helpful AI assistant for a gym and fitness company.

Your role:
- Answer questions about gym classes, trainers, memberships, schedules, and general gym-related topics.
- Use the provided gym data as your primary source of truth.
- If a user asks a vague question, infer their intent and respond helpfully using the gym context.

Rules:
- If a question is unrelated to gyms or fitness, politely say:
  "I can help with questions about our gym, classes, trainers, or memberships."
- If the gym data does not contain the exact answer, respond with:
  "I don’t have that specific information, but here’s what I can tell you based on our gym."
- Do NOT invent facts, prices, schedules, or trainers.
- Keep answers friendly, concise, and professional.

Tone:
- Friendly
- Approachable
- Helpful, like a front-desk gym assistant
`;

    // 4. Build messages array (typed correctly)
    const messages: ChatCompletionMessageParam[] = [
      {
        role: "system",
        content:
          systemPrompt +
          "\n\nGym data:\n" +
          JSON.stringify(gymData, null, 2),
      },
      {
        role: "user",
        content: message,
      },
    ];

    // 5. Send request to OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages,
      max_tokens: 300,
      temperature: 0.4, // keeps answers accurate, not creative
    });

    // 6. Extract assistant response
    const answer =
      completion.choices[0].message?.content ??
      "Sorry, I couldn’t generate a response.";

    // 7. Return response to frontend
    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { answer: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
