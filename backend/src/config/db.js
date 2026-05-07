const mongoose = require("mongoose");

async function connectDB() {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set in environment variables.");
  }

  await mongoose.connect(MONGODB_URI, {
    dbName: "myNewProjectDB"
  });

  // eslint-disable-next-line no-console
  console.log("MongoDB connected");
}

module.exports = connectDB;
