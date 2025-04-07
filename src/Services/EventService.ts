import axios from 'axios';

const API_URL =  import.meta.env.VITE_BASE_URL + "event"; 

class EventService {
  async getEvents() {
    try {
      const response = await axios.get(API_URL + "/getEvents");
      return response.data;
    } catch (error) {
      console.error("Error fetching events:", error);
      throw error;
    }
  }

  async getEventById(id: string) {
    try {
      const response = await axios.get(API_URL + "/getEventById/" + id);
      return response.data;
    } catch (error) {
      console.error("Error fetching event by ID:", error);
      throw error;
    }
  }
}
export default new EventService();

