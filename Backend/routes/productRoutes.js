const express = require("express");

const router = express.Router();

const Product = require("../models/Product");

const upload = require("../middleware/upload");

/* ADD PRODUCT */

router.post(
  "/add-product",
  upload.single("image"),
  async (req, res) => {

    try {

      const product =
        await Product.create({

          title: req.body.title,

          price: req.body.price,

          category: req.body.category,

          image: req.file.filename,

        });

      res.json(product);

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Error"
      });

    }

  }
);

/* GET PRODUCTS */

router.get(
  "/products",
  async (req, res) => {

    try {

      const products =
        await Product.find();

      res.json(products);

    } catch (error) {

      console.log(error);

    }

  }
);

/* DELETE PRODUCT */

router.delete(
  "/delete-product/:id",
  async (req, res) => {

    try {

      await Product.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Product Deleted"
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Delete Failed"
      });

    }

  }
);

/* UPDATE PRODUCT */

router.put(
  "/update-product/:id",
  async (req, res) => {

    try {

      const updatedProduct =
        await Product.findByIdAndUpdate(

          req.params.id,

          req.body,

          { new: true }

        );

      res.json(
        updatedProduct
      );

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Update Failed"
      });

    }

  }
);

module.exports = router;