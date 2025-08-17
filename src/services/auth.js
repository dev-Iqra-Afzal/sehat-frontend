import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8001'; // replace with your real URL

export const loginUser = async (username, password) => {
    const form = new URLSearchParams();
    form.append('username', username);
    form.append('password', password);
  
    try {
      const response = await axios.post(`${BASE_URL}/login`, form, {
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
  const response = await axios.post(`${BASE_URL}/users`, {
    name,
    username,
    email,
    password,
    role,
    hospitalName,
  });
  return response.data;
};
  
// Fetch resource for a given hospital professional by username
export const fetchResource = async (username) => {
  const response = await axios.get(`http://127.0.0.1:8003/resources/username/${username}`);
  // console
  console.log("response.data: ", response.data);
  return response.data;

};


