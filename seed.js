const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Check agar admin pehle se hai
    const adminExists = await User.findOne({ email: 'ankitjoom.agnayi@gmail.com' });
    if (adminExists) {
      console.log("Admin already exists!");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash('Agnayi@2026', 10);
    const admin = new User({
      name: 'Ankit Joom',
      email: 'ankitjoom.agnayi@gmail.com',
      password: hashedPassword,
      role: 'Admin'
    });

    await admin.save();
    console.log("Admin User Created Successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();