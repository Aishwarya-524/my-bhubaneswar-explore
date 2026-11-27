
const Place = require("../models/place");

// GET all places with search, category filtering, and pagination
const getAllPlaces = async (req, res) => {
  try {
    const { search, category } = req.query;

    // Pagination
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    // Build filter
    const filter = {};

    // Search by place name
    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    const places = await Place.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPlaces = await Place.countDocuments(filter);
    const totalPages = Math.ceil(totalPlaces / limit);

    res.status(200).json({
      success: true,
      count: places.length,
      totalPlaces,
      totalPages,
      currentPage: page,
      data: places,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET a single place by ID
const getPlaceById = async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);

    if (!place) {
      return res.status(404).json({
        success: false,
        message: "Place not found",
      });
    }

    res.status(200).json({
      success: true,
      data: place,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// GET a single place by slug
const getPlaceBySlug = async (req, res) => {
  try {
    const place = await Place.findOne({ slug: req.params.slug });

    if (!place) {
      return res.status(404).json({
        success: false,
        message: "Place not found",
      });
    }

    res.status(200).json({
      success: true,
      data: place,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// CREATE a new place
const createPlace = async (req, res) => {
  try {
    const {
      name,
      slug,
      category,
      description,
      shortDescription,
      location,
      image,
      highlights,
      featured,
    } = req.body;

    // Check required fields
    if (!name || !slug || !category || !description || !location) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide all required fields: name, slug, category, description, and location.",
      });
    }

    const newPlace = await Place.create({
      name,
      slug,
      category,
      description,
      shortDescription,
      location,
      image,
      highlights,
      featured,
    });

    res.status(201).json({
      success: true,
      message: "Place created successfully!",
      data: newPlace,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE an existing place
const updatePlace = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "slug",
      "category",
      "description",
      "shortDescription",
      "location",
      "image",
      "highlights",
      "featured",
    ];

    // Check for empty request body
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update.",
      });
    }

    // Reject fields that are not allowed
    const invalidFields = Object.keys(req.body).filter(
      (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid fields: ${invalidFields.join(", ")}`,
      });
    }

    const updatedPlace = await Place.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedPlace) {
      return res.status(404).json({
        success: false,
        message: "Place not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Place updated successfully!",
      data: updatedPlace,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE an existing place
const deletePlace = async (req, res) => {
  try {
    const deletedPlace = await Place.findByIdAndDelete(req.params.id);

    if (!deletedPlace) {
      return res.status(404).json({
        success: false,
        message: "Place not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Place deleted successfully!",
      data: deletedPlace,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET featured places
const getFeaturedPlaces = async (req, res) => {
  try {
    const places = await Place.find({ featured: true }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: places.length,
      data: places,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Export all controller functions
module.exports = {
  getAllPlaces,
  getPlaceById,
  getPlaceBySlug,
  createPlace,
  updatePlace,
  deletePlace,
  getFeaturedPlaces,
};