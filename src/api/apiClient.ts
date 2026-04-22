import axios from 'axios';
import { getContentType } from './api.helper';

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://dummyjson.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: getContentType(),
});
