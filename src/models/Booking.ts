import { Schema, models, model } from "mongoose";
const BookingSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    date: { type: String, required: true },
    notes: String,
    status: { type: String, enum: ["pending", "confirmed", "done"], default: "pending" },
  },
  { timestamps: true }
);
export default models.Booking || model("Booking", BookingSchema);
