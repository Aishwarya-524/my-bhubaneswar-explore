
const News = require("../models/news");


// GET all news (public: published only, admin: all statuses)
const getAllNews = async (req, res, next) => {
  try {
    const { search, category, featured, status } = req.query;

    const filter = {};

    // Public users can only see published articles.
    if (req.admin) {
      if (status && status !== "all") {
        filter.status = status;
      }
    } else {
      filter.status = "published";
    }

    if (category && category !== "all") {
      filter.category = category;
    }

    if (featured !== undefined) {
      filter.featured = featured === "true";
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const news = await News.find(filter).sort({ publishedAt: -1 });

    res.status(200).json({
      success: true,
      count: news.length,
      data: news,
    });
  } catch (error) {
    next(error);
  }
};


// GET featured news
const getFeaturedNews = async (req, res, next) => {
  try {
    const news = await News.find({
      status: "published",
      featured: true,
    }).sort({ publishedAt: -1 });

    res.status(200).json({
      success: true,
      count: news.length,
      data: news,
    });
  } catch (error) {
    next(error);
  }
};

// GET news by slug
const getNewsBySlug = async (req, res, next) => {
  try {
    const news = await News.findOne({
      slug: req.params.slug,
      status: "published",
    });

    if (!news) {
      return res.status(404).json({
        success: false,
        message: "News article not found",
      });
    }

    res.status(200).json({
      success: true,
      data: news,
    });
  } catch (error) {
    next(error);
  }
};

// GET news by ID
const getNewsById = async (req, res, next) => {
  try {
    const news = await News.findById(req.params.id);

    if (!news) {
      return res.status(404).json({
        success: false,
        message: "News article not found",
      });
    }

    res.status(200).json({
      success: true,
      data: news,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE news
const createNews = async (req, res, next) => {
  try {
    const news = await News.create(req.body);

    res.status(201).json({
      success: true,
      message: "News article created successfully",
      data: news,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE news
const updateNews = async (req, res, next) => {
  try {
    const news = await News.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!news) {
      return res.status(404).json({
        success: false,
        message: "News article not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "News article updated successfully",
      data: news,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE news
const deleteNews = async (req, res, next) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);

    if (!news) {
      return res.status(404).json({
        success: false,
        message: "News article not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "News article deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllNews,
  getFeaturedNews,
  getNewsBySlug,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
};
