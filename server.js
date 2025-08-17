const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Initialize express app
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory data store
let events = [
  { 
    id: '1', 
    title: 'Tech Conference 2023', 
    date: '2023-12-15', 
    location: 'San Francisco, CA', 
    description: 'Annual tech conference with industry leaders.',
    capacity: 500,
    registered: 320
  },
  { 
    id: '2', 
    title: 'React Native Workshop', 
    date: '2023-11-20', 
    location: 'Online', 
    description: 'Hands-on workshop for React Native developers.',
    capacity: 100,
    registered: 78
  },
  { 
    id: '3', 
    title: 'Mobile App Design', 
    date: '2023-12-01', 
    location: 'New York, NY', 
    description: 'Learn the latest in mobile app design trends.',
    capacity: 200,
    registered: 145
  },
];

let registrations = [];

// Routes

// Get all events
app.get('/events', (req, res) => {
  // Simulate network delay
  setTimeout(() => {
    res.json(events);
  }, 500);
});

// Get a specific event
app.get('/events/:id', (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (event) {
    res.json(event);
  } else {
    res.status(404).json({ error: 'Event not found' });
  }
});

// Register for an event
app.post('/registrations', (req, res) => {
  const { eventId, userId } = req.body;
  
  // Validate request
  if (!eventId || !userId) {
    return res.status(400).json({ 
      success: false, 
      message: 'Event ID and User ID are required' 
    });
  }
  
  // Check if event exists
  const event = events.find(e => e.id === eventId);
  if (!event) {
    return res.status(404).json({ 
      success: false, 
      message: 'Event not found' 
    });
  }
  
  // Check if already registered
  const existingRegistration = registrations.find(
    r => r.eventId === eventId && r.userId === userId
  );
  
  if (existingRegistration) {
    return res.status(400).json({ 
      success: false, 
      message: 'Already registered for this event' 
    });
  }
  
  // Check if event is full
  if (event.registered >= event.capacity) {
    return res.status(400).json({ 
      success: false, 
      message: 'Event is full' 
    });
  }
  
  // Simulate network delay
  setTimeout(() => {
    // Create registration
    const registration = {
      id: `reg-${Date.now()}`,
      eventId,
      userId,
      registeredAt: new Date().toISOString()
    };
    
    registrations.push(registration);
    event.registered += 1;
    
    res.status(201).json({ 
      success: true, 
      message: 'Successfully registered for the event',
      registration
    });
  }, 800);
});

// Get user's registrations
app.get('/users/:userId/registrations', (req, res) => {
  const { userId } = req.params;
  const userRegistrations = registrations
    .filter(r => r.userId === userId)
    .map(r => ({
      ...r,
      event: events.find(e => e.id === r.eventId)
    }));
  
  res.json(userRegistrations);
});

// Start server
app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log(`- GET    /events`);
  console.log(`- GET    /events/:id`);
  console.log(`- POST   /registrations`);
  console.log(`- GET    /users/:userId/registrations`);
});

module.exports = app;
