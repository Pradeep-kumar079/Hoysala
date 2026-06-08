require("dotenv").config();

const express =
  require("express");

const cors =
  require("cors");

const bodyParser =
  require("body-parser");

const connectDB =
  require("./config/Db");

const app =
  express();

const port =
  process.env.PORT || 5000;

/* ======================
   DATABASE
====================== */

connectDB();

/* ======================
   MIDDLEWARE
====================== */

app.use(cors());

app.use(bodyParser.json());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

/* ======================
   STATIC UPLOADS
====================== */

app.use(
  "/uploads",
  express.static("uploads")
);

/* ======================
   ROUTES
====================== */

app.use(
  "/api/admin",
  require("./routes/adminRoutes")
);

app.use(
  "/api/users",
  require("./routes/userRoutes")
);

app.use(
  "/api",
  require("./routes/categoryRoutes")
);

app.use(
  "/api",
  require("./routes/productRoutes")
);

/* ======================
   HOME ROUTE
====================== */

app.get("/", (req, res) => {

  res.send(
    "Hoysala Backend Running 🚀"
  );

});

/* ======================
   SERVER
====================== */

app.listen(port, () => {

  console.log(
    `Server is running on http://localhost:${port}`
  );

});