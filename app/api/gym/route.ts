import { NextResponse } from "next/server";
import { getGymData } from "@/lib/gymData";

export async function GET() {
  try {
    const gymData = getGymData();
    return NextResponse.json(gymData);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load gym data" },
      { status: 500 }
    );
  }
}
