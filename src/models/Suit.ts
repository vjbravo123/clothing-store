import { Schema, models, model } from "mongoose";
const SuitSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "Salwar Suit" }, // Anarkali, Patiala, Straight, Sharara...
    fabric: String,
    description: String,
    image: String, // primary image (first of `images`)
    images: { type: [String], default: undefined }, // gallery
    sizes: { type: [String], default: undefined },
    colors: { type: [String], default: undefined },
    featured: { type: Boolean, default: false },
    price: { type: Number, required: true },
    discountPrice: Number,
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);
export default models.Suit || model("Suit", SuitSchema);
