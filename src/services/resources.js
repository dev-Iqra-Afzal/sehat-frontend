// services/resource.js
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8003"; // Match your FastAPI host

export const getAllResources = () => axios.get(`${BASE_URL}/resources`);

export const updateResource = (id, data) =>
  axios.patch(`${BASE_URL}/resources/${id}`, data);

export const createResource = (data) => {
  return axios.post(`${BASE_URL}/resource`, data);
};