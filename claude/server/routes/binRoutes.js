const express = require('express');
const router = express.Router();
const multer = require('multer');
const { db, bucket } = require('../config/firebase');

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// GET /bins/status - Get all bins with their status
router.get('/status', async (req, res) => {
  try {
    const snapshot = await db.collection('bins').get();
    
    if (snapshot.empty) {
      // Return sample data if no bins in database
      return res.json([
        { 
          id: 'sample-1',
          location: 'Market Street', 
          status: 'Full', 
          statusColor: 'red',
          lastUpdated: new Date().toISOString()
        },
        { 
          id: 'sample-2',
          location: 'Main Square', 
          status: 'Half', 
          statusColor: 'yellow',
          lastUpdated: new Date().toISOString()
        },
        { 
          id: 'sample-3',
          location: 'Park Entrance', 
          status: 'OK', 
          statusColor: 'green',
          lastUpdated: new Date().toISOString()
        }
      ]);
    }
    
    const bins = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(bins);
  } catch (error) {
    console.error('Error fetching bins:', error);
    res.status(500).json({ 
      error: 'Failed to fetch bin status',
      message: error.message 
    });
  }
});

// GET /bins/:id - Get specific bin
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('bins').doc(req.params.id).get();
    
    if (!doc.exists) {
      return res.status(404).json({ error: 'Bin not found' });
    }
    
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Error fetching bin:', error);
    res.status(500).json({ 
      error: 'Failed to fetch bin',
      message: error.message 
    });
  }
});

// POST /bins - Create new bin
router.post('/', async (req, res) => {
  try {
    const { location, status, statusColor, latitude, longitude } = req.body;
    
    if (!location || !status) {
      return res.status(400).json({ 
        error: 'Missing required fields: location and status' 
      });
    }
    
    const binData = {
      location,
      status,
      statusColor: statusColor || 'green',
      latitude: latitude || null,
      longitude: longitude || null,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };
    
    const docRef = await db.collection('bins').add(binData);
    
    res.status(201).json({ 
      message: 'Bin created successfully',
      id: docRef.id,
      ...binData
    });
  } catch (error) {
    console.error('Error creating bin:', error);
    res.status(500).json({ 
      error: 'Failed to create bin',
      message: error.message 
    });
  }
});

// PUT /bins/:id - Update bin status
router.put('/:id', async (req, res) => {
  try {
    const { status, statusColor } = req.body;
    
    const updateData = {
      lastUpdated: new Date().toISOString()
    };
    
    if (status) updateData.status = status;
    if (statusColor) updateData.statusColor = statusColor;
    
    await db.collection('bins').doc(req.params.id).update(updateData);
    
    res.json({ 
      message: 'Bin updated successfully',
      id: req.params.id,
      ...updateData
    });
  } catch (error) {
    console.error('Error updating bin:', error);
    res.status(500).json({ 
      error: 'Failed to update bin',
      message: error.message 
    });
  }
});

// DELETE /bins/:id - Delete bin
router.delete('/:id', async (req, res) => {
  try {
    await db.collection('bins').doc(req.params.id).delete();
    res.json({ 
      message: 'Bin deleted successfully',
      id: req.params.id
    });
  } catch (error) {
    console.error('Error deleting bin:', error);
    res.status(500).json({ 
      error: 'Failed to delete bin',
      message: error.message 
    });
  }
});

// POST /bins/upload - Upload photo and create report
router.post('/upload', upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No photo uploaded' });
    }
    
    const file = req.file;
    const timestamp = Date.now();
    const filename = `${timestamp}-${file.originalname}`;
    const blob = bucket.file(`reports/${filename}`);
    
    const blobStream = blob.createWriteStream({
      metadata: {
        contentType: file.mimetype
      }
    });
    
    blobStream.on('error', (err) => {
      console.error('Upload error:', err);
      res.status(500).json({ 
        error: 'Failed to upload photo',
        message: err.message 
      });
    });
    
    blobStream.on('finish', async () => {
      try {
        // Make the file publicly accessible
        await blob.makePublic();
        
        const publicUrl = `https://storage.googleapis.com/${bucket.name}/${blob.name}`;
        
        // Create report in Firestore
        const reportData = {
          binId: req.body.binId || 'unknown',
          userId: req.body.userId || 'anonymous',
          location: req.body.location || 'Unknown location',
          photoUrl: publicUrl,
          aiResult: req.body.aiResult || 'Pending analysis',
          notes: req.body.notes || '',
          timestamp: new Date().toISOString()
        };
        
        const reportRef = await db.collection('reports').add(reportData);
        
        res.json({ 
          message: 'Photo uploaded successfully',
          reportId: reportRef.id,
          photoUrl: publicUrl,
          ...reportData
        });
      } catch (error) {
        console.error('Error saving report:', error);
        res.status(500).json({ 
          error: 'Photo uploaded but failed to save report',
          message: error.message 
        });
      }
    });
    
    blobStream.end(file.buffer);
  } catch (error) {
    console.error('Error handling upload:', error);
    res.status(500).json({ 
      error: 'Failed to process upload',
      message: error.message 
    });
  }
});

module.exports = router;