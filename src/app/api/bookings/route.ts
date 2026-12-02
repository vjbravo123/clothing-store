import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";

export async function POST(req: Request) {
  try {
    await connectDB();
    const b = await req.json();
    const name = typeof b.name === "string" ? b.name.trim() : "";
    const phone = typeof b.phone === "string" ? b.phone.trim() : "";
    const service = typeof b.service === "string" ? b.service.trim() : "";
    const date = typeof b.date === "string" ? b.date.trim() : "";
    const notes = typeof b.notes === "string" ? b.notes.trim() : "";

    if (!name || !/^\d{10}$/.test(phone) || !service || !date) {
      return NextResponse.json(
        { error: "Please provide valid name, 10-digit phone, service, and date." },
        { status: 400 }
      );
    }

    const created = await Booking.create({ name, phone, service, date, notes });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("Booking creation failed:", error);
    return NextResponse.json(
      { error: "Unable to create booking right now." },
      { status: 500 }
    );
  }
}
