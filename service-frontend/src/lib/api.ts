// frontend/src/lib/api.ts
import axios from 'axios';

// Prefer environment variable for API base URL; fall back to localhost for dev.
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true, // ensure cookies are sent/received across requests
});

// IMPORTANT: We no longer set the token globally here.
// It will be handled on a per-request basis by our server actions.

export default apiClient;