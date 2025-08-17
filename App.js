import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// Screens
import EventsScreen from './src/screens/EventsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import EventDetailScreen from './src/screens/EventDetailScreen';

// Context
import { EventsProvider } from './src/context/EventsContext';

// Create navigators
const Tab = createBottomTabNavigator();
const EventsStack = createNativeStackNavigator();

// Events Stack Navigator
function EventsStackScreen() {
  return (
    <EventsStack.Navigator>
      <EventsStack.Screen 
        name="EventsList" 
        component={EventsScreen} 
        options={{ title: 'Upcoming Events' }}
      />
      <EventsStack.Screen 
        name="EventDetails" 
        component={EventDetailScreen}
        options={{ title: 'Event Details' }}
      />
    </EventsStack.Navigator>
  );
}

// Main App Component
export default function App() {
  return (
    <EventsProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Events') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              } else if (route.name === 'Profile') {
                iconName = focused ? 'person' : 'person-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
          })}
        >
          <Tab.Screen 
            name="Events" 
            component={EventsStackScreen} 
            options={{ headerShown: false }}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen} 
            options={{ title: 'My Profile' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </EventsProvider>
  );
}
