const mongoose = require('mongoose');
require('dotenv').config();

async function fixSecurityIndex() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;
    const collection = db.collection('securities');

    // Drop the old securityId index
    try {
      await collection.dropIndex('securityId_1');
      console.log('✅ Dropped old securityId_1 index');
    } catch (err) {
      console.log('Index may not exist, continuing...');
    }

    // Get all indexes to verify
    const indexes = await collection.indexes();
    console.log('\nCurrent indexes:', indexes);

    console.log('\n✅ Fix complete! You can now register security staff.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixSecurityIndex();
