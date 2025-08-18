// services/resource.js
import axios from "axios";
import { getApiUrl } from '../utils/api';

export const getAllResources = async () => {
  try {
    return await axios.get(getApiUrl('/resources'));
  } catch (error) {
    console.error('Error fetching all resources:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch resources' };
  }
};

export const updateResource = async (id, data) => {
  try {
    return await axios.patch(getApiUrl(`/resources/${id}`), data);
  } catch (error) {
    console.error('Error updating resource:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to update resource' };
  }
};

export const createResource = async (data) => {
  try {
    return await axios.post(getApiUrl('/resources'), data);
  } catch (error) {
    console.error('Error creating resource:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to create resource' };
  }
};