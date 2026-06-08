const User = require("../models/User");

/* SAVE GOOGLE USER */
const saveUser = async (req, res) => {
  try {
    const {
      name,
      email,
      image,
      googleId,
    } = req.body;

    /* Check Existing User */

    let user = await User.findOne({
      email,
    });

    /* Create New User */

    if (!user) {
      user = await User.create({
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
      message: "Server Error",
    });

  }
};

/* GET USERS */
const getUsers = async (req, res) => {
  try {

    const users = await User.find();

    res.status(200).json(users);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }
};

module.exports = {
  saveUser,
  getUsers,
};