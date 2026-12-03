import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Suit from "@/models/Suit";
import PurchaseRequest from "@/models/PurchaseRequest";

const clean = (v: unknown, max = 500) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  try {
    const b = await req.json();
    const suitId = clean(b?.suitId, 50);
    const customerName = clean(b?.name, 100);
    const customerPhone = clean(b?.phone, 20);
    const customerNote = clean(b?.note);
    const option = clean(b?.option, 100);

    if (!mongoose.Types.ObjectId.isValid(suitId)) {
      return NextResponse.json({ error: "Invalid suit." }, { status: 400 });
    }
    if (customerName.length < 2 || !/^\d{10}$/.test(customerPhone)) {
      return NextResponse.json(
        { error: "Please provide your name and a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    await connectDB();

    // Price always comes from the database, never from the client.
    const suit = await Suit.findById(suitId).lean();
    if (!suit) {
      return NextResponse.json({ error: "Suit not found." }, { status: 404 });
    }

    // Avoid duplicate pending requests from the same person for the same suit.
    const existing = await PurchaseRequest.exists({
      suit: suit._id,
      customerPhone,
      status: "pending",
    });
    if (existing) {
      return NextResponse.json(
        { error: "You already have a pending request for this suit. We will contact you soon." },
        { status: 409 }
      );
    }

    const created = await PurchaseRequest.create({
      suit: suit._id,
      suitName: suit.name,
      suitCategory: suit.category,
      suitImage: suit.image,
      option,
      listedPrice: suit.discountPrice ?? suit.price,
      customerName,
      customerPhone,
      customerNote,
    });

    return NextResponse.json({ ok: true, id: String(created._id) }, { status: 201 });
  } catch (error) {
    console.error("Purchase request failed:", error);
    return NextResponse.json(
      { error: "Unable to send your request right now." },
      { status: 500 }
    );
  }
}
