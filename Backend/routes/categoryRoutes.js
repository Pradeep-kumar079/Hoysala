const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  addCategory,
  getCategories,
} = require("../controllers/categoryController");

/* ADD CATEGORY */
router.post(
  "/add-category",
  upload.single("image"),
  addCategory
);

/* GET CATEGORIES */
router.get(
  "/categories",
  getCategories
);

module.exports = router;