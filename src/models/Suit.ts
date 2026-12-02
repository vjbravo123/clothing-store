import { Schema, models, model } from "mongoose";
const SuitSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "Salwar Suit" }, // Anarkali, Patiala, Straight, Sharara...
    fabric: String,
    description: String,
    image: String,
    price: { type: Number, required: true },
    discountPrice: Number,
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);
export default models.Suit || model("Suit", SuitSchema);
