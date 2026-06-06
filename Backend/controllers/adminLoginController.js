const adminLoginController = (req, res) => {

  const { email, password } = req.body;

  const adminEmail =
    process.env.ADMIN_EMAIL || "admin@gmail.com";

  const adminPassword =
    process.env.ADMIN_PASSWORD || "admin123";

  if (
    email === adminEmail &&
    password === adminPassword
  ) {

    res.status(200).json({
      message: "Admin login successful",
    });

  } else {

    res.status(401).json({
      message: "Invalid credentials",
    });

  }
};

module.exports = { adminLoginController };