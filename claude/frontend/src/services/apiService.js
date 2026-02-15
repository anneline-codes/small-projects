// API Service - Frontend to Backend Communication
const API_BASE_URL = 'http://localhost:5000';

// Bin Management APIs
export const binAPI = {
  // Get all bin statuses
  getStatus: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bins/status`);
      if (!response.ok) throw new Error('Failed to fetch bin status');
      return await response.json();
    } catch (error) {
      console.error('Error fetching bin status:', error);
      throw error;
    }
  },

  // Upload photo and create report
  uploadPhoto: async (file, binId, userId) => {
    try {
      const formData = new FormData();
      formData.append('photo', file);
      formData.append('binId', binId);
      formData.append('userId', userId);

      const response = await fetch(`${API_BASE_URL}/bins/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to upload photo');
      return await response.json();
    } catch (error) {
      console.error('Error uploading photo:', error);
      throw error;
    }
  },
};

// Alert Management APIs
export const alertAPI = {
  // Get all alerts
  getAlerts: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts`);
      if (!response.ok) throw new Error('Failed to fetch alerts');
      return await response.json();
    } catch (error) {
      console.error('Error fetching alerts:', error);
      throw error;
    }
  },

  // Create new alert
  createAlert: async (alertData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alertData),
      });

      if (!response.ok) throw new Error('Failed to create alert');
      return await response.json();
    } catch (error) {
      console.error('Error creating alert:', error);
      throw error;
    }
  },
};
