const Category = require("../models/Category");

/* ADD CATEGORY */
const addCategory = async (req, res) => {
  try {
    const category = await Category.create({
      name: req.body.name,
      image: req.file.filename,
    });

    res.status(201).json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to add category",
    });
  }
};

/* GET CATEGORIES */
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    res.status(200).json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch categories",
    });
  }
};

module.exports = {
  addCategory,
  getCategories,
};