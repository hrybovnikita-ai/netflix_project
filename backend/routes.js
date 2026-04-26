const express = require("express");
const userRoutes = require("./routes/userRoutes");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).send("Welcome back!");
});

router.use("/users", userRoutes);

module.exports = router;
