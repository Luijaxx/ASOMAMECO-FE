import axios from 'axios';

const API_URL =  import.meta.env.VITE_BASE_URL + "events"; 

class EventService {
  // Create a new event
  async createEvent(eventData: any) {
    try {
      const response = await axios.post(API_URL + "/create", eventData);
      return response.data;
    } catch (error) {
      console.error("Error creating event:", error);
      throw error;
    }
  }

  // Update event details
  async updateEvent(eventId: string, updateData: any) {
    try {
      const response = await axios.put(API_URL + "/updateEvent/" + eventId, updateData);
      return response.data;
    } catch (error) {
      console.error("Error updating event:", error);
      throw error;
    }
  }

  // Search for events based on a query
  async searchEvents() {
    try {
      const response = await axios.get(API_URL + "/search");
      return response.data;
    } catch (error) {
      console.error("Error searching events:", error);
      throw error;
    }
  }

  // Deactivate (cancel) an event
  async deactivateEvent(eventId: string) {
    try {
      const response = await axios.put(API_URL + "/deactivateEvent/" + eventId);
      return response.data;
    } catch (error) {
      console.error("Error deactivating event:", error);
      throw error;
    }
  }

  // Register a user's attendance to an event
  async registerAttendance(eventId: string, userId: string) {
    try {
      const response = await axios.post(API_URL + "/registerAttendance", { eventId, userId });
      return response.data;
    } catch (error) {
      console.error("Error registering attendance:", error);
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

