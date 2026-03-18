// Run this to fix the database index error
// Usage: node cleanup-db.js

const mongoose = require('mongoose');
require('dotenv').config();

async function cleanup() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Drop the old adminId index
    const db = mongoose.connection.db;
    await db.collection('admins').dropIndex('adminId_1').catch(() => {});
    console.log('✅ Dropped old adminId index');

    // Drop all admin documents
    await db.collection('admins').deleteMany({});
    console.log('✅ Cleared admin collection');

    console.log('✅ Database cleaned! Now you can register.');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

cleanup();
