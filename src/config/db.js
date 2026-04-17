const mongoose = require('mongoose');
require('dotenv').config();

async function ConnectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connection successful");
  } catch (err) {
    console.log(err);
  }
}

module.exports = ConnectDB;