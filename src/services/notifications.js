// services/notifications.js
import axios from 'axios';
import { getApiUrl } from '../utils/api';

export const fetchNotifications = async (userId) => {
  try {
    const response = await axios.get(getApiUrl(`/notifications/${userId}`));
    return response.data;
  } catch (error) {
    console.error('Error fetching notifications:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch notifications' };
  }
};