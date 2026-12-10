
const mongoose = require("mongoose");

const connectDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
  } catch (error) {
    console.error("db connection error");
    process.exit(1);
  }
};

module.exports = connectDatabase;
