import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8008';

export const askAI = async (prompt) => {
  try {
    const response = await axios.post(`${BASE_URL}/chat`, {
      prompt: prompt
    });

    console.log("response.data.response: ", response.data.response)
    return response.data.response; // backend returns { "response": ... }
  } catch (error) {
    console.error('Error communicating with AI:', error);
    throw error;
  }
};
