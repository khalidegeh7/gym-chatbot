import { NextResponse } from "next/server";
import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    // 1. Read user message
    const { message } = await req.json();

    // 2. Fetch gym data from your own API
    const gymRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/gym`
    );

    const gymData = await gymRes.json();

    // 3. Build system prompt
    const systemPrompt = `
You are a friendly gym assistant for a fitness company.

Your job:
- Help users with questions about classes, trainers, schedules, and memberships
- Answer even vague or goal-based questions by recommending relevant options
- Use ONLY the gym data provided
- If the question is unrelated, politely say you can only help with gym-related questions
- If the data does not contain the answer, say you don’t have that information

Gym data:
${JSON.stringify(gymData)}
`;

    // 4. Send messages to OpenAI
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      max_tokens: 300,
    });

    // 5. Return AI response
    const answer = response.choices[0].message?.content;

    return NextResponse.json({ answer });
  } catch (error) {
    return NextResponse.json(
      { answer: "Sorry, something went wrong." },
      { status: 500 }
    );
  }
}
