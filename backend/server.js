const express = require("express");
const cors = require("cors");

const connectDatabase = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const appRoutes = require("./routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());

connectDatabase();

app.use("/", appRoutes);
app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
