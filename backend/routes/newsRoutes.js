
const express = require("express");
const router = express.Router();

const {
  getAllNews,
  getFeaturedNews,
  getNewsBySlug,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
} = require("../controllers/newsController");

const { protectAdmin } = require("../middleware/authMiddleware");

// ADMIN-ONLY: Get all news, including drafts
router.get("/admin", protectAdmin, getAllNews);

// PUBLIC ROUTES
router.get("/featured", getFeaturedNews);
router.get("/slug/:slug", getNewsBySlug);
router.get("/:id", protectAdmin, getNewsById);
router.get("/", getAllNews);

// ADMIN-ONLY: CREATE, UPDATE, DELETE
router.post("/", protectAdmin, createNews);
router.put("/:id", protectAdmin, updateNews);
router.delete("/:id", protectAdmin, deleteNews);

module.exports = router;
