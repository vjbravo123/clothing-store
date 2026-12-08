import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Suit from "@/models/Suit";
import PurchaseRequest from "@/models/PurchaseRequest";
import { sendRequestReceivedMessage } from "@/lib/whatsappNotify";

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

    // Let the customer know on WhatsApp that their request went through.
    // A WhatsApp failure must never fail the request itself - it is already saved.
    let whatsappSent = false;
    try {
      const wa = await sendRequestReceivedMessage({
        customerName,
        customerPhone,
        suitName: suit.name,
        option: option || undefined,
        price: suit.discountPrice ?? suit.price,
      });
      whatsappSent = wa.ok;
      await PurchaseRequest.findByIdAndUpdate(
        created._id,
        wa.ok
          ? {
              $set: {
                ackStatus: "sent",
                ackMessageId: wa.messageId,
                ackSentAt: new Date(),
              },
            }
          : { $set: { ackStatus: "failed", ackError: wa.error } }
      );
    } catch (e) {
      console.error("Request-received WhatsApp step failed:", e);
    }

    return NextResponse.json(
      { ok: true, id: String(created._id), whatsappSent },
      { status: 201 }
    );
  } catch (error) {
    console.error("Purchase request failed:", error);
    return NextResponse.json(
      { error: "Unable to send your request right now." },
      { status: 500 }
    );
  }
}
