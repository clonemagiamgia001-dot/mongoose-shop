const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://clonemagiamgia01db_user:123123Aa@cluster0.5753tf7.mongodb.net/"
    );
    console.log("MongoDB connected");
  } catch (err) {
    console.log("DB error", err);
  }
};

module.exports = connectDB;