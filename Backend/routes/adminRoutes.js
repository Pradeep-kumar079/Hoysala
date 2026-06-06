const express = require("express");

const router = express.Router();

const {
  adminLoginController,
} = require("../controllers/adminLoginController");

router.post("/admin/login", adminLoginController);

module.exports = router;