const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');

async function checkUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const users = await User.find({});
    console.log('Users:', users);
  } catch (e) {
    console.error(e);
  } finally {
    mongoose.disconnect();
  }
}

checkUsers();