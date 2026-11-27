
const Cafe = require("../models/cafe");

// GET all cafes
const getAllCafes = async (req, res, next) => {
  try {
    const { search, category } = req.query;

    const filter = {};

    if (category && category !== "all") {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ];
    }

    const cafes = await Cafe.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: cafes.length,
      data: cafes,
    });
  } catch (error) {
    next(error);
  }
};

// GET featured cafes
const getFeaturedCafes = async (req, res, next) => {
  try {
    const cafes = await Cafe.find({
      featured: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cafes.length,
      data: cafes,
    });
  } catch (error) {
    next(error);
  }
};

// GET cafe by ID
const getCafeById = async (req, res, next) => {
  try {
    const cafe = await Cafe.findById(req.params.id);

    if (!cafe) {
      return res.status(404).json({
        success: false,
        message: "Cafe not found",
      });
    }

    res.status(200).json({
      success: true,
      data: cafe,
    });
  } catch (error) {
    next(error);
  }
};

// GET cafe by slug
const getCafeBySlug = async (req, res, next) => {
  try {
    const cafe = await Cafe.findOne({
      slug: req.params.slug,
    });

    if (!cafe) {
      return res.status(404).json({
        success: false,
        message: "Cafe not found",
      });
    }

    res.status(200).json({
      success: true,
      data: cafe,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE cafe
const createCafe = async (req, res, next) => {
  try {
    const cafe = await Cafe.create(req.body);

    res.status(201).json({
      success: true,
      message: "Cafe created successfully!",
      data: cafe,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE cafe
const updateCafe = async (req, res, next) => {
  try {
    const cafe = await Cafe.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!cafe) {
      return res.status(404).json({
        success: false,
        message: "Cafe not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Cafe updated successfully!",
      data: cafe,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE cafe
const deleteCafe = async (req, res, next) => {
  try {
    const cafe = await Cafe.findByIdAndDelete(req.params.id);

    if (!cafe) {
      return res.status(404).json({
        success: false,
        message: "Cafe not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Cafe deleted successfully!",
      data: cafe,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCafes,
  getFeaturedCafes,
  getCafeById,
  getCafeBySlug,
  createCafe,
  updateCafe,
  deleteCafe,
};
