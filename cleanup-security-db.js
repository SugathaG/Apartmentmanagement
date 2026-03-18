const mongoose = require('mongoose');
require('dotenv').config();

async function cleanupDatabase() {
  try {
    console.log('🔧 Starting database cleanup...\n');
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const db = mongoose.connection.db;
    
    // Clean up securities collection
    console.log('📋 Cleaning securities collection...');
    const securitiesCollection = db.collection('securities');
    
    // Get all indexes
    const indexes = await securitiesCollection.indexes();
    console.log('Current indexes:', indexes.map(i => i.name));
    
    // Drop all indexes except _id
    for (const index of indexes) {
      if (index.name !== '_id_') {
        try {
          await securitiesCollection.dropIndex(index.name);
          console.log(`✅ Dropped index: ${index.name}`);
        } catch (err) {
          console.log(`⚠️  Could not drop ${index.name}: ${err.message}`);
        }
      }
    }
    
    // Recreate only the necessary indexes
    console.log('\n📋 Creating new indexes...');
    await securitiesCollection.createIndex({ phone: 1 }, { unique: true });
    console.log('✅ Created phone index (unique)');
    
    // Verify final indexes
    const finalIndexes = await securitiesCollection.indexes();
    console.log('\n✅ Final indexes:', finalIndexes.map(i => i.name));
    
    console.log('\n🎉 Database cleanup complete!');
    console.log('You can now register security staff without errors.\n');
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

cleanupDatabase();
