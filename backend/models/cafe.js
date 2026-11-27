
const mongoose = require("mongoose");

const cafeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Cafe name is required"],
      trim: true,
    },

    slug: {
      type: String,
      required: [true, "Cafe slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },

    category: {
      type: String,
      required: [true, "Cafe category is required"],
      enum: ["coffee", "bakery", "dessert", "restaurant", "rooftop"],
    },

    description: {
      type: String,
      required: [true, "Cafe description is required"],
      trim: true,
    },

    shortDescription: {
      type: String,
      trim: true,
    },

    location: {
      type: String,
      required: [true, "Cafe location is required"],
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },

    highlights: {
      type: [String],
      default: [],
    },

    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Cafe", cafeSchema, "cafes");
