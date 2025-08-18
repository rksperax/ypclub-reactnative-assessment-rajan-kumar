import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={({ route }) => ({
				tabBarIcon: ({ focused, color, size }) => {
					let iconName: keyof typeof Ionicons.glyphMap = 'calendar-outline';
					if (route.name === 'index') {
						iconName = focused ? 'calendar' : 'calendar-outline';
					} else if (route.name === 'profile') {
						iconName = focused ? 'person' : 'person-outline';
					}
					return <Ionicons name={iconName} size={size} color={color} />;
				},
				tabBarActiveTintColor: '#007AFF',
				tabBarInactiveTintColor: 'gray',
			})}
		>
			<Tabs.Screen name="index" options={{ title: 'Events', headerShown: false }} />
			<Tabs.Screen name="profile" options={{ title: 'My Profile' }} />
		</Tabs>
	);
} 