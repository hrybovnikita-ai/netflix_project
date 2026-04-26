const mongoose = require("mongoose");

const connectDatabase = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.warn("MONGO_URI is not set. Database connection was skipped.");
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("Successfully connected to the database.");
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

module.exports = connectDatabase;
