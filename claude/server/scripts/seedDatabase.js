const { db } = require('../config/firebase');

const sampleBins = [
  {
    location: 'Market Street',
    status: 'Full',
    statusColor: 'red',
    latitude: -1.9441,
    longitude: 30.0619,
    capacity: 100,
    currentLevel: 95,
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    location: 'Main Square',
    status: 'Half',
    statusColor: 'yellow',
    latitude: -1.9536,
    longitude: 30.0605,
    capacity: 100,
    currentLevel: 50,
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    location: 'Park Entrance',
    status: 'OK',
    statusColor: 'green',
    latitude: -1.9403,
    longitude: 30.0587,
    capacity: 100,
    currentLevel: 20,
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    location: 'Bus Station',
    status: 'Half',
    statusColor: 'yellow',
    latitude: -1.9506,
    longitude: 30.0588,
    capacity: 100,
    currentLevel: 60,
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    location: 'Community Center',
    status: 'OK',
    statusColor: 'green',
    latitude: -1.9456,
    longitude: 30.0612,
    capacity: 100,
    currentLevel: 15,
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString()
  }
];

const sampleAlerts = [
  {
    message: '🚨 Bin Full — Pickup Scheduled',
    color: 'red',
    location: 'Market Street',
    binId: null, // Will be set after bins are created
    timestamp: new Date().toISOString(),
    resolved: false
  },
  {
    message: '🌿 Compost Ready for Collection',
    color: 'green',
    location: 'Community Garden',
    binId: null,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    resolved: false
  },
  {
    message: '⚠️ Bin Nearing Capacity',
    color: 'yellow',
    location: 'Bus Station',
    binId: null,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    resolved: false
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Check if data already exists
    const binsSnapshot = await db.collection('bins').limit(1).get();
    if (!binsSnapshot.empty) {
      console.log('⚠️  Database already contains bins. Skipping seed.');
      console.log('   Delete existing data first if you want to reseed.\n');
      return;
    }

    // Seed bins
    console.log('📦 Adding sample bins...');
    const binIds = [];
    for (const bin of sampleBins) {
      const docRef = await db.collection('bins').add(bin);
      binIds.push(docRef.id);
      console.log(`   ✅ Added bin: ${bin.location} (${docRef.id})`);
    }

    // Update alerts with actual bin IDs
    console.log('\n📢 Adding sample alerts...');
    sampleAlerts[0].binId = binIds[0]; // Market Street
    sampleAlerts[2].binId = binIds[3]; // Bus Station

    for (const alert of sampleAlerts) {
      const docRef = await db.collection('alerts').add(alert);
      console.log(`   ✅ Added alert: ${alert.message} (${docRef.id})`);
    }

    // Add a sample report
    console.log('\n📸 Adding sample report...');
    const sampleReport = {
      binId: binIds[0],
      userId: 'sample-user',
      location: 'Market Street',
      photoUrl: 'https://via.placeholder.com/400x300?text=Sample+Bin+Photo',
      aiResult: 'Bin is 95% full - urgent pickup needed',
      notes: 'Overflow observed, needs immediate attention',
      timestamp: new Date().toISOString()
    };
    const reportRef = await db.collection('reports').add(sampleReport);
    console.log(`   ✅ Added report: ${reportRef.id}`);

    console.log('\n✨ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Bins: ${binIds.length}`);
    console.log(`   Alerts: ${sampleAlerts.length}`);
    console.log(`   Reports: 1\n`);

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

// Run seeding
seedDatabase()
  .then(() => {
    console.log('🎉 All done! You can now start the server with: npm run dev\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });