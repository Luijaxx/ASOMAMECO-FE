import axios from 'axios';

const API_URL = import.meta.env.VITE_BASE_URL + 'users';

class UserService {
  async login(user: any) {
    try {
      const response = await axios.post(API_URL + '/login/', user);
      return response;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  }

  async createUser(user: any) {
    try {
      const response = await axios.post(API_URL + '/createUser', user);
      return response.data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async updateUser(user: any) {
    try {
      const response = await axios.put(API_URL + '/updateUser', user);
      return response.data;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  async getUsers() {
    try {
      const response = await axios.get(API_URL + "/search");
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async getUserById(id: string) {
    try {
      const response = await axios.get(API_URL + '/getUserById/' + id);
      return response.data;
    } catch (error) {
      console.error('Error fetching user by ID:', error);
      throw error;
    }
  }

  async recoverPassword(email: string) {
    try {
      const response = await axios.post(API_URL + '/request-pasword-recovery', { email });
      return response.data;
    } catch (error) {
      console.error('Error recovering password:', error);
      throw error;
    }
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      const response = await axios.post(API_URL + '/reset-password/', { token, newPassword });
      return response.data;
    } catch (error) {
      console.error('Error resetting password:', error);
      throw error;
    }
  }
}
export default new UserService();
