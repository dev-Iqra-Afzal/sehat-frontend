// services/bloodSources.js
import axios from 'axios';
import { getApiUrl } from '../utils/api';

export const fetchBloodSources = async (location) => {
  try {
    const response = await axios.get(getApiUrl(`/blood/${location}`));
    return response.data;
  } catch (error) {
    console.error('Error fetching blood sources:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch sources' };
  }
};