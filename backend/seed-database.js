const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import models
const Guide = require('./models/Guide');
const Travel = require('./models/Travel');
const Payment = require('./models/Payment');
const Transport = require('./models/Transport');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✓ Connected to MongoDB'))
.catch(err => {
  console.error('✗ MongoDB connection error:', err);
  process.exit(1);
});

// Seed data
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Clear existing data
    console.log('Clearing existing data...');
    await Guide.deleteMany({});
    await Travel.deleteMany({});
    await Payment.deleteMany({});
    await Transport.deleteMany({});
    console.log('✓ Existing data cleared\n');

    // Import guides
    console.log('Importing guides...');
    const guidesData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'seed', 'guides.json'), 'utf-8')
    );
    await Guide.insertMany(guidesData);
    console.log(`✓ Imported ${guidesData.length} guides\n`);

    // Import travel destinations
    console.log('Importing travel destinations...');
    const travelsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'seed', 'travels.json'), 'utf-8')
    );
    await Travel.insertMany(travelsData);
    console.log(`✓ Imported ${travelsData.length} travel destinations\n`);

    // Import payment guides
    console.log('Importing payment guides...');
    const paymentsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'seed', 'payments.json'), 'utf-8')
    );
    await Payment.insertMany(paymentsData);
    console.log(`✓ Imported ${paymentsData.length} payment guides\n`);

    // Import transport guides
    console.log('Importing transport guides...');
    const transportsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'seed', 'transports.json'), 'utf-8')
    );
    await Transport.insertMany(transportsData);
    console.log(`✓ Imported ${transportsData.length} transport guides\n`);

    console.log('✅ Database seeding completed successfully!\n');
    console.log('Summary:');
    console.log(`  - Guides: ${guidesData.length}`);
    console.log(`  - Travel Destinations: ${travelsData.length}`);
    console.log(`  - Payment Guides: ${paymentsData.length}`);
    console.log(`  - Transport Guides: ${transportsData.length}`);

    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();
