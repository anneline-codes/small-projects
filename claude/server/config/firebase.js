const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

let db, bucket;

try {
  // Try to load service account key from file
  const serviceAccountPath = path.join(__dirname, '..', 'serviceAccountKey.json');
  
  if (fs.existsSync(serviceAccountPath)) {
    console.log('✅ Found serviceAccountKey.json');
    const serviceAccount = require(serviceAccountPath);
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET || `${serviceAccount.project_id}.appspot.com`
    });
    
    console.log('✅ Firebase initialized with service account file');
  } else {
    // Fallback to environment variables
    console.log('⚠️  serviceAccountKey.json not found. Using environment variables.');
    
    if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PRIVATE_KEY) {
      throw new Error('Missing required Firebase environment variables');
    }
    
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
      }),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET
    });
    
    console.log('✅ Firebase initialized with environment variables');
  }

  db = admin.firestore();
  bucket = admin.storage().bucket();
  
  console.log('✅ Firestore and Storage connected');
} catch (error) {
  console.error('❌ Firebase initialization error:', error.message);
  console.error('\n📝 To fix this:');
  console.error('   1. Download serviceAccountKey.json from Firebase Console');
  console.error('   2. Place it in the backend root folder');
  console.error('   OR');
  console.error('   3. Set environment variables in .env file:');
  console.error('      FIREBASE_PROJECT_ID=your-project-id');
  console.error('      FIREBASE_CLIENT_EMAIL=your-client-email');
  console.error('      FIREBASE_PRIVATE_KEY=your-private-key');
  console.error('      FIREBASE_STORAGE_BUCKET=your-bucket-name');
  process.exit(1);
}

module.exports = { db, bucket, admin };