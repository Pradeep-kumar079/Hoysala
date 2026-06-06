const express =
  require("express");

const router =
  express.Router();

const Category =
  require("../models/Category");

const upload =
  require("../middleware/upload");

/* ADD CATEGORY */

router.post(

  "/add-category",

  upload.single("image"),

  async (req, res) => {

    try {

      const category =
        await Category.create({

          name:
            req.body.name,

          image:
            req.file.filename,

        });

      res.json(category);

    } catch (error) {

      console.log(error);

    }

  }

);

/* GET CATEGORIES */

router.get(
  "/categories",
  async (req, res) => {

    const categories =
      await Category.find();

    res.json(categories);

  }
);

module.exports = router;