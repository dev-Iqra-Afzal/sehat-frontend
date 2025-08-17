import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8002';
const RESOURCES_BASE_URL = 'http://127.0.0.1:8003';

export const fetchHospitalsByLocation = async (location) => {
  const response = await axios.get(`${BASE_URL}/hospitals/${location}`);
  return response.data;
};

export const fetchHospitalsByName = async (name) => {
  const response = await axios.get(`${BASE_URL}/all-hospitals/${name}`);
  return response.data;
};

export const fetchHospitalResources = async (hospitalName) => {
  const encodedName = encodeURIComponent(hospitalName);
  const response = await axios.get(`${RESOURCES_BASE_URL}/resources/${encodedName}`);
  return response.data;
};


export const fetchHospitalData = async (hospitalName) => {
  const encodedName = encodeURIComponent(hospitalName);
  const response = await axios.get(`${BASE_URL}/hospitals/data/${encodedName}`);

  // console.log("full response:", response.data); 

  const received_data = response.data.hospital[0]; 

  return received_data;
};

