import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Suit from "@/models/Suit";
import { DEFAULT_SUITS } from "@/lib/seedSuits";

let seedPromise: Promise<void> | null = null;

async function ensureSeeded() {
  if (!seedPromise) {
    seedPromise = (async () => {
      const count = await Suit.countDocuments();
      if (count === 0) {
        await Suit.insertMany(DEFAULT_SUITS);
      }
    })().finally(() => {
      seedPromise = null;
    });
  }
  return seedPromise;
}

export async function GET() {
  try {
    await connectDB();
    await ensureSeeded();
    const suits = await Suit.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(suits);
  } catch (error) {
    console.error("Failed to fetch suits:", error);
    return NextResponse.json(
      { error: "Unable to load suits collection" },
      { status: 500 }
    );
  }
}
