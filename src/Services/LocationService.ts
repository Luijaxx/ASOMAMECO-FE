import axios from 'axios';

const API_URL = import.meta.env.VITE_BASE_URL + 'locations';

class LocationService {
  async createLocation(locationData: any) {
    try {
      const response = await axios.post(
        API_URL + '/',
        locationData
      );
      return response.data;
    } catch (error) {
      console.error('Error creating location:', error);
      throw error;
    }
  }

  async updateLocation(locationId: string, updateData: any) {
    try {
      const response = await axios.put(
        API_URL + '/updateLocation/' + locationId,
        updateData
      );
      return response.data;
    } catch (error) {
      console.error('Error updating location:', error);
      throw error;
    }
  }

  async getAllLocations() {
    try {
      const response = await axios.get(API_URL + '/search')
      return response.data;
    } catch (error) {
      console.error('Error fetching all locations:', error);
      throw error;
    }
  }

  async getLocationById(locationId: string) {
    try {
      const response = await axios.get(
        API_URL + '/getLocationById/' + locationId
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching location by ID:', error);
      throw error;
    }
  }

  async deleteLocation(locationId: string) {
    try {
      const response = await axios.delete(
        API_URL + '/deleteLocation/' + locationId
      );
      return response.data;
    } catch (error) {
      console.error('Error deleting location:', error);
      throw error;
    }
  }
}

export default new LocationService();
