import React, { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

// Create context
export const EventsContext = createContext();

// Mock API endpoints
const API_URL = 'http://localhost:3000';

// Context Provider
export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all events
  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      // In a real app, this would be an actual API call
      // const response = await axios.get(`${API_URL}/events`);
      // setEvents(response.data);
      
      // Mock data for demonstration
      setTimeout(() => {
        setEvents([
          { id: '1', title: 'Tech Conference 2023', date: '2023-12-15', location: 'San Francisco, CA', description: 'Annual tech conference with industry leaders.' },
          { id: '2', title: 'React Native Workshop', date: '2023-11-20', location: 'Online', description: 'Hands-on workshop for React Native developers.' },
          { id: '3', title: 'Mobile App Design', date: '2023-12-01', location: 'New York, NY', description: 'Learn the latest in mobile app design trends.' },
        ]);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to fetch events. Please try again later.');
      setLoading(false);
      console.error('Error fetching events:', err);
    }
  }, []);

  // Register for an event
  const registerForEvent = useCallback(async (eventId) => {
    try {
      // In a real app, this would be an actual API call
      // await axios.post(`${API_URL}/registrations`, { eventId, userId: 'user123' });
      
      // Mock registration
      const event = events.find(e => e.id === eventId);
      if (event && !registeredEvents.some(e => e.id === eventId)) {
        setRegisteredEvents(prev => [...prev, event]);
        return { success: true };
      }
      return { success: false, message: 'Already registered for this event' };
    } catch (err) {
      console.error('Error registering for event:', err);
      return { success: false, message: 'Failed to register for event' };
    }
  }, [events, registeredEvents]);

  // Check if user is registered for an event
  const isRegistered = useCallback((eventId) => {
    return registeredEvents.some(event => event.id === eventId);
  }, [registeredEvents]);

  // Fetch events on component mount
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return (
    <EventsContext.Provider
      value={{
        events,
        registeredEvents,
        loading,
        error,
        registerForEvent,
        isRegistered,
        refreshEvents: fetchEvents,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
};

export default EventsContext;
