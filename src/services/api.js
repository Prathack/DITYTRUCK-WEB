import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example booking endpoint wrappers to integrate with FastAPI later
export const bookingApi = {
  getRates: async (payload) => {
    // Placeholder for backend integration
    // return apiClient.post('/booking/rates', payload);
    return Promise.resolve({ data: { estimatedTotal: 0 } });
  },
  createBooking: async (payload) => {
    // return apiClient.post('/booking', payload);
    return Promise.resolve({ data: { bookingId: 'TEMP-BOOKING-ID' } });
  },
};

