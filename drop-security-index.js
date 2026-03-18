const mongoose = require('mongoose');
require('dotenv').config();

async function fixSecurityCollection() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const db = mongoose.connection.db;
    const collection = db.collection('securities');

    // Get all indexes
    console.log('Current indexes:');
    const indexes = await collection.indexes();
    console.log(indexes);

    // Try to drop the problematic index
    console.log('\nAttempting to drop securityId_1 index...');
    try {
      await collection.dropIndex('securityId_1');
      console.log('✅ Successfully dropped securityId_1 index');
    } catch (err) {
      console.log('⚠️  Index may not exist or already dropped');
    }

    // Verify indexes after drop
    console.log('\nIndexes after cleanup:');
    const finalIndexes = await collection.indexes();
    console.log(finalIndexes);

    console.log('\n✅ Fix complete! You can now register security staff.');
    console.log('Please restart your server: npm start\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n⚠️  If error persists, try this in MongoDB shell:');
    console.log('   mongosh');
    console.log('   use apartment_management');
    console.log('   db.securities.drop()');
    console.log('   exit');
    process.exit(1);
  }
}

fixSecurityCollection();
