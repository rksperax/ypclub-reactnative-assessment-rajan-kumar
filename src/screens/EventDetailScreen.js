import React, { useContext, useLayoutEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { EventsContext } from '../context/EventsContext';

const EventDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { event: initialEvent } = route.params;
  
  const { registerForEvent, isRegistered } = useContext(EventsContext);
  const registered = isRegistered(initialEvent.id);

  // Set header options
  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Event Details',
    });
  }, [navigation]);

  const handleRegister = async () => {
    const result = await registerForEvent(initialEvent.id);
    if (result.success) {
      Alert.alert('Success', `You have successfully registered for ${initialEvent.title}`);
    } else {
      Alert.alert('Registration Failed', result.message || 'Could not register for this event');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{initialEvent.title}</Text>
        <View style={styles.metaContainer}>
          <View style={styles.metaItem}>
            <Ionicons name="calendar" size={20} color="#666" />
            <Text style={styles.metaText}>{initialEvent.date}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="location" size={20} color="#666" />
            <Text style={styles.metaText}>{initialEvent.location}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This Event</Text>
        <Text style={styles.description}>
          {initialEvent.description || 'No description available for this event.'}
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.button, registered && styles.registeredButton]}
          onPress={handleRegister}
          disabled={registered}
        >
          <Text style={styles.buttonText}>
            {registered ? 'Already Registered' : 'Register for Event'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  metaContainer: {
    gap: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
  },
  footer: {
    padding: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  registeredButton: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EventDetailScreen;
