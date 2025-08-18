/**
 * API utility functions and constants
 */

// Base API URL from environment variables
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

/**
 * Creates a full API URL by appending the endpoint to the base URL
 * @param {string} endpoint - The API endpoint (should start with '/')
 * @returns {string} The complete API URL
 */
export const getApiUrl = (endpoint) => {
  // Make sure endpoint starts with '/'
  const formattedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${API_BASE_URL}${formattedEndpoint}`;
};

/**
 * Default fetch options for API requests
 */
export const defaultFetchOptions = {
  headers: {
    'Content-Type': 'application/json',
  },
};

/**
 * Creates fetch options with authentication token
 * @param {Object} options - Additional fetch options
 * @returns {Object} Fetch options with authentication headers
 */
export const getAuthFetchOptions = (options = {}) => {
  const token = localStorage.getItem('token');
  
  return {
    ...defaultFetchOptions,
    ...options,
    headers: {
      ...defaultFetchOptions.headers,
      ...(options.headers || {}),
      Authorization: token ? `Bearer ${token}` : '',
    },
  };
};
