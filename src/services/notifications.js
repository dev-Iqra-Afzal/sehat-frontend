// services/bloodSources.js
import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8007'; // or your backend URL

export const fetchNotifications = async (userId) => {
  try {
    const response = await axios.get(`${BASE_URL}/notifications/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching notifications:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch notifications' };
  }
};