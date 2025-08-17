// services/bloodSources.js
import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8004'; // or your backend URL

export const fetchBloodSources = async (location) => {
  try {
    const response = await axios.get(`${BASE_URL}/blood/${location}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching blood sources:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch sources' };
  }
};
