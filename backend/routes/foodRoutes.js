const express = require("express");

const router = express.Router();

const {
  getAllFood,
  getFeaturedFood,
  getFoodById,
  getFoodBySlug,
  createFood,
  updateFood,
  deleteFood,
} = require("../controllers/foodController");

const { protectAdmin } = require("../middleware/authMiddleware");

// PUBLIC ROUTES
router.get("/", getAllFood);
router.get("/featured", getFeaturedFood);
router.get("/slug/:slug", getFoodBySlug);
router.get("/:id", getFoodById);

// ADMIN-ONLY ROUTES
router.post("/", protectAdmin, createFood);
router.put("/:id", protectAdmin, updateFood);
router.delete("/:id", protectAdmin, deleteFood);

module.exports = router;