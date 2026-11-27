const express = require("express");

const router = express.Router();

const {
  getAllCafes,
  getFeaturedCafes,
  getCafeById,
  getCafeBySlug,
  createCafe,
  updateCafe,
  deleteCafe,
} = require("../controllers/cafeController");

const { protectAdmin } = require("../middleware/authMiddleware");

// PUBLIC ROUTES
router.get("/", getAllCafes);
router.get("/featured", getFeaturedCafes);
router.get("/slug/:slug", getCafeBySlug);
router.get("/:id", getCafeById);

// ADMIN-ONLY ROUTES
router.post("/", protectAdmin, createCafe);
router.put("/:id", protectAdmin, updateCafe);
router.delete("/:id", protectAdmin, deleteCafe);

module.exports = router;