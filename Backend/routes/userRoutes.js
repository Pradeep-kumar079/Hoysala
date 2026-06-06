const express = require("express");

const router = express.Router();

const User =
  require("../models/User");

/* SAVE GOOGLE USER */

router.post(
  "/save-user",
  async (req, res) => {

    try {

      const {
        name,
        email,
        image,
        googleId,
      } = req.body;

      /* Check Existing */

      let user =
        await User.findOne({
          email,
        });

      /* Create New User */

      if (!user) {

        user =
          await User.create({

            name,

            email,

            image,

            googleId,

          });

      }

      res.status(200).json(user);

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);

/* GET USERS */

router.get(
  "/users",
  async (req, res) => {

    try {

      const users =
        await User.find();

      res.json(users);

    } catch (error) {

      res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);

module.exports = router;