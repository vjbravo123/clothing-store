import { Schema, models, model } from "mongoose";

/**
 * A customer's "I want to buy this suit" request. No online payment — money is
 * settled offline. The admin site reviews each request, records the negotiated
 * price and the payment status, and approves/rejects it.
 *
 * Customer-side fields are written by this site; the "admin" fields are filled
 * by the admin website.
 */
const PurchaseRequestSchema = new Schema(
  {
    // --- Written by the customer site -------------------------------------
    suit: { type: Schema.Types.ObjectId, ref: "Suit", required: true, index: true },
    // Snapshot so the record stays readable even if the suit is edited/removed.
    suitName: { type: String, required: true },
    suitCategory: String,
    suitImage: String,
    option: String, // size / format picked on the product page
    listedPrice: { type: Number, required: true }, // price shown to the customer at request time

    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    customerNote: String,

    // --- Managed by the admin site ----------------------------------------
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
    finalPrice: Number, // price settled after negotiation
    paymentStatus: {
      type: String,
      enum: ["pending", "partial", "paid"],
      default: "pending",
    },
    amountPaid: { type: Number, default: 0 },
    adminNote: String,
    adminSeen: { type: Boolean, default: false }, // false => shows as a new notification
    reviewedAt: Date,

    // WhatsApp "we received your request" message sent by the customer website.
    // sent = accepted by Meta; delivered/read/failed are filled in by the admin webhook.
    ackStatus: { type: String, enum: ["none", "sent", "delivered", "read", "failed"], default: "none" },
    ackMessageId: String,
    ackError: String,
    ackErrorCode: Number,
    ackSentAt: Date,
    ackDeliveredAt: Date,

    // WhatsApp message sent to the customer when the admin approves (written by the admin site)
    whatsappStatus: { type: String, enum: ["none", "sent", "failed"], default: "none" },
    whatsappMessageId: String,
    whatsappError: String,
    whatsappSentAt: Date,
  },
  { timestamps: true }
);

PurchaseRequestSchema.index({ status: 1, createdAt: -1 });

export default models.PurchaseRequest ||
  model("PurchaseRequest", PurchaseRequestSchema);
