
const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Food name is required"],
      trim: true,
    },

    slug: {
      type: String,
      required: [true, "Food slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },

    category: {
      type: String,
      required: [true, "Food category is required"],
      enum: ["odia", "street-food", "restaurant", "sweets", "snacks"],
    },

    description: {
      type: String,
      required: [true, "Food description is required"],
      trim: true,
    },

    shortDescription: {
      type: String,
      trim: true,
    },

    location: {
      type: String,
      required: [true, "Food location is required"],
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

module.exports = mongoose.model("Food", foodSchema);
