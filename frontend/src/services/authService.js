import axios from 'axios';

const API_BASE_URL = '/api/auth';

const authAPI = {
  signup: async (data) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/signup`, data);
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'Lỗi kết nối đến server' };
    }
  },

  login: async (data) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, data);
      return response.data;
    } catch (error) {
      return error.response?.data || { success: false, message: 'Lỗi kết nối đến server' };
    }
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
  },

  getCurrentUser: () => {
    return localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;
  },

  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('userId', user.userId);
  }
};

export default authAPI;
