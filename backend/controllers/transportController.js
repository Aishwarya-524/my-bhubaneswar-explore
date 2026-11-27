
const Transport = require("../models/transport");

// GET all transport options
const getAllTransport = async (req, res, next) => {
  try {
    const { search, category, featured } = req.query;
    const filter = {};

    if (category && category !== "all") {
      filter.category = category;
    }

    if (featured !== undefined) {
      filter.featured = featured === "true";
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ];
    }

    const transport = await Transport.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: transport.length,
      data: transport,
    });
  } catch (error) {
    next(error);
  }
};

// GET featured transport options
const getFeaturedTransport = async (req, res, next) => {
  try {
    const transport = await Transport.find({
      featured: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: transport.length,
      data: transport,
    });
  } catch (error) {
    next(error);
  }
};

// GET transport by slug
const getTransportBySlug = async (req, res, next) => {
  try {
    const transport = await Transport.findOne({
      slug: req.params.slug,
    });

    if (!transport) {
      return res.status(404).json({
        success: false,
        message: "Transport option not found",
      });
    }

    res.status(200).json({
      success: true,
      data: transport,
    });
  } catch (error) {
    next(error);
  }
};

// GET transport by ID
const getTransportById = async (req, res, next) => {
  try {
    const transport = await Transport.findById(req.params.id);

    if (!transport) {
      return res.status(404).json({
        success: false,
        message: "Transport option not found",
      });
    }

    res.status(200).json({
      success: true,
      data: transport,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE transport option
const createTransport = async (req, res, next) => {
  try {
    const transport = await Transport.create(req.body);

    res.status(201).json({
      success: true,
      data: transport,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE transport option
const updateTransport = async (req, res, next) => {
  try {
    const transport = await Transport.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!transport) {
      return res.status(404).json({
        success: false,
        message: "Transport option not found",
      });
    }

    res.status(200).json({
      success: true,
      data: transport,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE transport option
const deleteTransport = async (req, res, next) => {
  try {
    const transport = await Transport.findByIdAndDelete(
      req.params.id
    );

    if (!transport) {
      return res.status(404).json({
        success: false,
        message: "Transport option not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Transport option deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTransport,
  getFeaturedTransport,
  getTransportBySlug,
  getTransportById,
  createTransport,
  updateTransport,
  deleteTransport,
};
