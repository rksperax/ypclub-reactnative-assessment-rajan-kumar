import React, { useContext, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { EventsContext } from '../context/EventsContext';

// Event Card Component
const EventCard = ({ event, isRegistered, onRegister }) => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('EventDetails', { event });
  };

  const handleRegister = async (e) => {
    e.stopPropagation();
    const result = await onRegister(event.id);
    if (result.success) {
      Alert.alert('Success', `You have successfully registered for ${event.title}`);
    } else {
      Alert.alert('Registration Failed', result.message || 'Could not register for this event');
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <View style={styles.cardContent}>
        <Text style={styles.title}>{event.title}</Text>
        <View style={styles.detailRow}>
          <Ionicons name="calendar" size={16} color="#666" />
          <Text style={styles.detailText}>{event.date}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="location" size={16} color="#666" />
          <Text style={styles.detailText}>{event.location}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.button, isRegistered && styles.registeredButton]}
          onPress={handleRegister}
          disabled={isRegistered}
        >
          <Text style={styles.buttonText}>
            {isRegistered ? 'Registered' : 'Register'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

// Main Events Screen
const EventsScreen = () => {
  const { events, loading, error, registerForEvent, isRegistered } = useContext(EventsContext);

  const renderItem = useCallback(({ item }) => (
    <EventCard 
      event={item} 
      isRegistered={isRegistered(item.id)}
      onRegister={registerForEvent}
    />
  ), [isRegistered, registerForEvent]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => {}}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text>No events available</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardContent: {
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    color: '#666',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  registeredButton: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: 'red',
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default EventsScreen;
