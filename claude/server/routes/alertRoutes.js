const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// GET /alerts - Get all alerts
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('alerts')
      .orderBy('timestamp', 'desc')
      .limit(50)
      .get();
    
    if (snapshot.empty) {
      // Return sample alerts if none in database
      return res.json([
        {
          id: 'sample-1',
          message: '🚨 Bin Full — Pickup Scheduled',
          color: 'red',
          location: 'Market Street',
          timestamp: new Date().toISOString(),
          resolved: false
        },
        {
          id: 'sample-2',
          message: '🌿 Compost Ready for Collection',
          color: 'green',
          location: 'Community Garden',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          resolved: false
        }
      ]);
    }
    
    const alerts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(alerts);
  } catch (error) {
    console.error('Error fetching alerts:', error);
    res.status(500).json({ 
      error: 'Failed to fetch alerts',
      message: error.message 
    });
  }
});

// GET /alerts/active - Get only unresolved alerts
router.get('/active', async (req, res) => {
  try {
    const snapshot = await db.collection('alerts')
      .where('resolved', '==', false)
      .orderBy('timestamp', 'desc')
      .get();
    
    const alerts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(alerts);
  } catch (error) {
    console.error('Error fetching active alerts:', error);
    res.status(500).json({ 
      error: 'Failed to fetch active alerts',
      message: error.message 
    });
  }
});

// POST /alerts - Create new alert
router.post('/', async (req, res) => {
  try {
    const { message, color, location, binId } = req.body;
    
    if (!message) {
      return res.status(400).json({ 
        error: 'Message is required' 
      });
    }
    
    const alertData = {
      message,
      color: color || 'yellow',
      location: location || 'Unknown location',
      binId: binId || null,
      timestamp: new Date().toISOString(),
      resolved: false
    };
    
    const docRef = await db.collection('alerts').add(alertData);
    
    res.status(201).json({ 
      message: 'Alert created successfully',
      id: docRef.id,
      ...alertData
    });
  } catch (error) {
    console.error('Error creating alert:', error);
    res.status(500).json({ 
      error: 'Failed to create alert',
      message: error.message 
    });
  }
});

// PUT /alerts/:id/resolve - Mark alert as resolved
router.put('/:id/resolve', async (req, res) => {
  try {
    await db.collection('alerts').doc(req.params.id).update({
      resolved: true,
      resolvedAt: new Date().toISOString()
    });
    
    res.json({ 
      message: 'Alert resolved successfully',
      id: req.params.id
    });
  } catch (error) {
    console.error('Error resolving alert:', error);
    res.status(500).json({ 
      error: 'Failed to resolve alert',
      message: error.message 
    });
  }
});

// DELETE /alerts/:id - Delete alert
router.delete('/:id', async (req, res) => {
  try {
    await db.collection('alerts').doc(req.params.id).delete();
    res.json({ 
      message: 'Alert deleted successfully',
      id: req.params.id
    });
  } catch (error) {
    console.error('Error deleting alert:', error);
    res.status(500).json({ 
      error: 'Failed to delete alert',
      message: error.message 
    });
  }
});

module.exports = router;