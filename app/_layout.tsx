import { Stack } from 'expo-router';
import React from 'react';
import { EventsProvider } from '../src/context/EventsContext';

export default function RootLayout() {
	return (
		<EventsProvider>
			<Stack>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				<Stack.Screen name="EventDetails" options={{ title: 'Event Details' }} />
			</Stack>
		</EventsProvider>
	);
} 