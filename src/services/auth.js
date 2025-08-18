import axios from 'axios';
import { getApiUrl, getAuthFetchOptions } from '../utils/api';

export const loginUser = async (username, password) => {
    const form = new URLSearchParams();
    form.append('username', username);
    form.append('password', password);
  
    try {
      const response = await axios.post(getApiUrl('/auth/login'), form, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
  
      return response.data;
    } catch (error) {
      console.error('Login error details:', error.response?.data?.detail || error.message);
      throw error.response?.data || { message: 'Login failed' };
    }
};

export const registerUser = async (name, username, email, password, role, hospitalName = '') => {
  try {
    const response = await axios.post(getApiUrl('/auth/users'), {
      name,
      username,
      email,
      password,
      role,
      hospitalName,
    });
    return response.data;
  } catch (error) {
    console.error('Registration error:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Registration failed' };
  }
};
  
// Fetch resource for a given hospital professional by username
export const fetchResource = async (username) => {
  try {
    const response = await axios.get(getApiUrl(`/resources/username/${username}`));
    console.log("response.data: ", response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching resource:', error.response?.data || error.message);
    throw error.response?.data || { message: 'Failed to fetch resource' };
  }
};