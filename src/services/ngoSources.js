// services/ngoSources.js
import axios from 'axios';
import { getApiUrl } from '../utils/api';

export const fetchNgoSources = async (location) => {
  try {
    const response = await axios.get(getApiUrl(`/ngo/${location}`));
    return response.data;
  } catch (error) {
    console.error('Error fetching NGO sources:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch NGO sources' };
  }
};