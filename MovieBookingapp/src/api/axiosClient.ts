import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'https://6b0d7d3a895470b8a1605919.mockapi.io/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});