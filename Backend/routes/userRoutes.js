const express = require("express");

const router = express.Router();

const {
  saveUser,
  getUsers,
} = require("../controllers/userController");

/* SAVE GOOGLE USER */

router.post(
  "/save-user",
  saveUser
);

/* GET USERS */

router.get(
  "/users",
  getUsers
);

module.exports = router;