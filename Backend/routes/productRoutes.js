const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  addProduct,
  getProducts,
  deleteProduct,
  updateProduct,
} = require("../controllers/productController");

/* ADD PRODUCT */
router.post(
  "/add-product",
  upload.single("image"),
  addProduct
);

/* GET PRODUCTS */
router.get(
  "/products",
  getProducts
);

/* DELETE PRODUCT */
router.delete(
  "/delete-product/:id",
  deleteProduct
);

/* UPDATE PRODUCT */
router.put(
  "/update-product/:id",
  updateProduct
);

module.exports = router;