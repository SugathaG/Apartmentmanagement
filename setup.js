// Run this script to create initial demo data
// Usage: node setup.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./backend/models/Admin');
const Security = require('./backend/models/Security');
const Apartment = require('./backend/models/Apartment');

async function setup() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Security.deleteMany({});
    await Apartment.deleteMany({});
    console.log('Cleared existing data');

    // Create admin
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    const admin = new Admin({
      name: 'System Administrator',
      email: 'admin@apartment.com',
      adminId: 'ADMIN001',
      password: hashedAdminPassword
    });
    await admin.save();
    console.log('✓ Admin account created');

    // Create security staff
    const hashedSecurityPassword = await bcrypt.hash('security123', 10);
    const security = new Security({
      name: 'John Security',
      phone: '9876543210',
      securityId: 'SEC001',
      shift_time: 'Day Shift',
      password: hashedSecurityPassword
    });
    await security.save();
    console.log('✓ Security staff account created');

    // Create sample apartments
    const apartments = [
      { apartment_number: 'A-101', floor: 1, type: '2BHK', status: 'Vacant' },
      { apartment_number: 'A-102', floor: 1, type: '2BHK', status: 'Vacant' },
      { apartment_number: 'A-201', floor: 2, type: '2BHK', status: 'Vacant' },
      { apartment_number: 'B-101', floor: 1, type: '3BHK', status: 'Vacant' },
      { apartment_number: 'B-102', floor: 1, type: '3BHK', status: 'Vacant' },
      { apartment_number: 'C-101', floor: 1, type: '1BHK', status: 'Occupied' },
      { apartment_number: 'C-201', floor: 2, type: '1BHK', status: 'Vacant' },
    ];

    for (const apt of apartments) {
      const apartment = new Apartment(apt);
      await apartment.save();
    }
    console.log('✓ Sample apartments created');

    console.log('\n=== DEMO ACCOUNTS CREATED ===');
    console.log('\n📧 ADMIN LOGIN:');
    console.log('  Email: admin@apartment.com');
    console.log('  Password: admin123');
    console.log('  Admin ID: ADMIN001');
    
    console.log('\n🔒 SECURITY LOGIN:');
    console.log('  Phone: 9876543210');
    console.log('  Password: security123');
    console.log('  Security ID: SEC001');
    
    console.log('\n🏠 APARTMENTS:');
    console.log('  7 sample apartments created');
    console.log('  Residents can register for any available apartment');
    
    console.log('\n📝 NEXT STEPS:');
    console.log('  1. Start the server: npm start');
    console.log('  2. Visit: http://localhost:5000');
    console.log('  3. Register residents (they need admin approval)');
    console.log('  4. Test visitor management system');
    
    process.exit(0);
  } catch (error) {
    console.error('Setup error:', error.message);
    process.exit(1);
  }
}

setup();
