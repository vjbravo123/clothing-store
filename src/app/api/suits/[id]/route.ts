import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Suit from "@/models/Suit";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid suit ID" }, { status: 400 });
    }
    await connectDB();
    const suit = await Suit.findById(id).lean();
    if (!suit) {
      return NextResponse.json({ error: "Suit not found" }, { status: 404 });
    }
    return NextResponse.json(suit);
  } catch (error) {
    console.error("Failed to fetch suit:", error);
    return NextResponse.json(
      { error: "Unable to load suit details" },
      { status: 500 }
    );
  }
}
