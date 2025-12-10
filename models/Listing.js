import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    supplier_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: String,
      enum: ["raw_material", "service", "other"],
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    quantity_available: {
      type: Number,
      required: true,
      min: 0,
    },
    unit: {
      type: String,
      required: true,
      enum: ["kg", "ton", "litre", "piece", "meter"],
    },
    location_country: {
      type: String,
      required: true,
    },
    pricing_mode: {
      type: String,
      enum: ["fixed", "rfq_only"],
      required: true,
    },
    unit_price: {
      type: Number,
      required: function () {
        return this.pricing_mode === "fixed";
      },
      min: 0,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const Listing = mongoose.model("Listing", listingSchema);
