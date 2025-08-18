import axios from 'axios';
import { getApiUrl } from '../utils/api';

export const askAI = async (prompt) => {
  try {
    const response = await axios.post(getApiUrl('/ai/chat'), {
      prompt: prompt
    });

    console.log("response.data.response: ", response.data.response);
    return response.data.response; // backend returns { "response": ... }
  } catch (error) {
    console.error('Error communicating with AI:', error);
    throw error;
  }
};