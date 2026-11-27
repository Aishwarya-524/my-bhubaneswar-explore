
const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  getAdminProfile,
  logoutAdmin,
} = require("../controllers/adminController");

const { protectAdmin } = require("../middleware/authMiddleware");

// Admin login
router.post("/login", loginAdmin);

// Admin profile
router.get("/profile", protectAdmin, getAdminProfile);

// Admin logout
router.post("/logout", logoutAdmin);

module.exports = router;
