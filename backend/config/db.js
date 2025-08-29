const mongoose = require("mongoose"); //connect and interact with mongodb

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }); //connection stable and compatible with the latest MongoDB drivers.
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1); //stops the application if connection fails
  }
};

module.exports = connectDB; //imported into server.js.
