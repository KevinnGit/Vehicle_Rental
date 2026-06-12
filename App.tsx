import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import HomeScreen from './src/screens/HomeScreen';
import BookingsScreen from './src/screens/BookingsScreen';

const Tab = createBottomTabNavigator();

/**
 * Main App Component
 * 
 * This is the entry point of the application. It sets up the bottom tab navigation
 * which allows users to switch between:
 * - Home: Browse and search vehicles
 * - Bookings: Manage their reservations
 * 
 * Key Learning Concepts:
 * - NavigationContainer: Manages navigation state
 * - Tab.Navigator: Creates tab-based navigation
 * - screenOptions: Customize each tab's appearance
 */
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // Customize tab icons based on route name
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = 'car';
            } else if (route.name === 'Bookings') {
              iconName = 'calendar-check';
            }
            return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#999',
          headerShown: true,
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Available Vehicles' }}
        />
        <Tab.Screen
          name="Bookings"
          component={BookingsScreen}
          options={{ title: 'My Bookings' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
