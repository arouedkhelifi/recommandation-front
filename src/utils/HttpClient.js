import axios from 'axios';

// Environment variables with fallbacks
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://127.0.0.1:8000';
const API_TIMEOUT = process.env.REACT_APP_API_TIMEOUT || 60000 * 60; // 60 minutes

/**
 * Singleton Axios HTTP client configured for the API gateway
 */
class HttpClient {
  constructor() {
    this.instance = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    });

    // Request interceptor for logging, auth tokens, etc.
    this.instance.interceptors.request.use(
      (config) => {
        // You can add auth tokens here if needed
        // config.headers.Authorization = `Bearer ${getToken()}`;
        return config;
      },
      (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
      }
    );

    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          // Server responded with non-2xx status
          console.error('API Error:', error.response.status, error.response.data);
          
          // Handle specific status codes if needed
          if (error.response.status === 401) {
            // Handle unauthorized (e.g., redirect to login)
          }
        } else if (error.request) {
          // Request made but no response received
          console.error('Network Error: No response received', error.request);
        } else {
          // Error in setting up the request
          console.error('Request configuration error:', error.message);
        }
        
        return Promise.reject(error);
      }
    );
  }

  getAxiosInstance() {
    return this.instance;
  }
}

const httpClient = new HttpClient();
export default httpClient;
