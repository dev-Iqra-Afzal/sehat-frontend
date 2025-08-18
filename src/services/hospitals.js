import axios from 'axios';
import { getApiUrl } from '../utils/api';

export const fetchHospitalsByLocation = async (location) => {
  try {
    const response = await axios.get(getApiUrl(`/hospitals/${location}`));
    return response.data;
  } catch (error) {
    console.error('Error fetching hospitals by location:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch hospitals' };
  }
};

export const fetchHospitalsByName = async (name) => {
  try {
    const response = await axios.get(getApiUrl(`/hospitals/all-hospitals/${name}`));
    return response.data;
  } catch (error) {
    console.error('Error fetching hospitals by name:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch hospitals' };
  }
};

export const fetchHospitalResources = async (hospitalName) => {
  try {
    const encodedName = encodeURIComponent(hospitalName);
    const response = await axios.get(getApiUrl(`/resources/${encodedName}`));
    return response.data;
  } catch (error) {
    console.error('Error fetching hospital resources:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch hospital resources' };
  }
};

export const fetchHospitalData = async (hospitalName) => {
  try {
    const encodedName = encodeURIComponent(hospitalName);
    const response = await axios.get(getApiUrl(`/hospitals/data/${encodedName}`));
    
    const received_data = response.data.hospital[0]; 
    return received_data;
  } catch (error) {
    console.error('Error fetching hospital data:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch hospital data' };
  }
};