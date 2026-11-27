
const express = require("express");

const router = express.Router();

const {
  getAllPlaces,
  getFeaturedPlaces,
  getPlaceById,
  getPlaceBySlug,
  createPlace,
  updatePlace,
  deletePlace,
} = require("../controllers/placeController");

const { protectAdmin } = require("../middleware/authMiddleware");

// PUBLIC ROUTES

// GET all places
router.get("/", getAllPlaces);

// GET featured places
router.get("/featured", getFeaturedPlaces);

// GET a single place by slug
router.get("/slug/:slug", getPlaceBySlug);

// GET a single place by ID
router.get("/:id", getPlaceById);

// ADMIN-ONLY ROUTES

// CREATE a new place
router.post("/", protectAdmin, createPlace);

// UPDATE an existing place
router.put("/:id", protectAdmin, updatePlace);

// DELETE an existing place
router.delete("/:id", protectAdmin, deletePlace);

module.exports = router;
