
const express = require("express");
const router = express.Router();

const {
  getAllTransport,
  getFeaturedTransport,
  getTransportBySlug,
  getTransportById,
  createTransport,
  updateTransport,
  deleteTransport,
} = require("../controllers/transportController");

const { protectAdmin } = require("../middleware/authMiddleware");

// PUBLIC ROUTES
router.get("/", getAllTransport);
router.get("/featured", getFeaturedTransport);
router.get("/slug/:slug", getTransportBySlug);
router.get("/:id", getTransportById);

// ADMIN-ONLY ROUTES
router.post("/", protectAdmin, createTransport);
router.put("/:id", protectAdmin, updateTransport);
router.delete("/:id", protectAdmin, deleteTransport);

module.exports = router;
