
const express = require("express");
const router = express.Router();

const {
  getAllEvents,
  getPublishedEvents,
  getFeaturedEvents,
  getEventById,
  getEventBySlug,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const { protectAdmin } = require("../middleware/authMiddleware");

// PUBLIC ROUTES
router.get("/published", getPublishedEvents);
router.get("/featured", getFeaturedEvents);
router.get("/slug/:slug", getEventBySlug);

// ADMIN-ONLY ROUTES
router.get("/", protectAdmin, getAllEvents);
router.get("/:id", protectAdmin, getEventById);
router.post("/", protectAdmin, createEvent);
router.put("/:id", protectAdmin, updateEvent);
router.delete("/:id", protectAdmin, deleteEvent);

module.exports = router;
