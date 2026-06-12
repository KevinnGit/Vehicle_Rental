# Vehicle Rental Mobile App

A beginner-friendly React Native and Expo mobile application for vehicle rental. This app demonstrates essential React Native concepts including navigation, state management, UI components, and user interaction.

## Features

- **Vehicle Listing**: Browse available vehicles with details (seats, transmission, fuel type)
- **Search Functionality**: Filter vehicles by name or type
- **Booking Management**: Create and manage vehicle bookings
- **Bottom Tab Navigation**: Easy navigation between home and bookings screens
- **Responsive Design**: Works on iOS, Android, and Web platforms

## Project Structure

```
src/
├── screens/
│   ├── HomeScreen.tsx         # Vehicle listing and search
│   └── BookingsScreen.tsx     # User bookings management
├── components/
│   └── VehicleCard.tsx        # Reusable vehicle card component
├── data/
│   └── vehicles.ts            # Mock vehicle data
└── types/
    └── index.ts               # TypeScript interfaces
```

## Key Concepts Covered

### 1. **React Hooks**
   - `useState`: Manage component state (search query, vehicles, bookings)
   - `useEffect`: Handle side effects (if needed)

### 2. **Navigation**
   - Bottom Tab Navigator for switching between screens
   - Navigation prop passing between screens

### 3. **Component Composition**
   - Custom VehicleCard component for reusability
   - Props drilling for data flow

### 4. **State Management**
   - Local component state for search filtering
   - Dynamic list rendering based on state changes

### 5. **UI Components**
   - FlatList for efficient list rendering
   - TextInput for search functionality
   - TouchableOpacity for interactive buttons
   - Icons from Expo Vector Icons

### 6. **Styling**
   - StyleSheet API for responsive design
   - Flexbox layout system
   - SafeAreaView for proper screen spacing

### 7. **TypeScript**
   - Strong typing with interfaces
   - Type-safe props in components

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Choose your platform:**
   - Press `i` for iOS simulator (macOS only)
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app (mobile devices)

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Build and run on Android
- `npm run ios` - Build and run on iOS
- `npm run web` - Run in web browser

## How to Use the App

### Home Screen
1. View all available vehicles
2. Use the search bar to filter by vehicle name or type
3. See vehicle details: seats, transmission, and daily price
4. Click "Book Now" to proceed with booking

### Bookings Screen
1. View all your bookings
2. See booking status (Confirmed/Pending)
3. View rental period and total price
4. Cancel bookings if needed

## Extending the App

### Ideas to add more features:
1. **Date Picker**: Implement calendar for selecting rental dates
2. **Payment Integration**: Add payment gateway
3. **User Authentication**: Login/signup functionality
4. **Reviews & Ratings**: User reviews for vehicles
5. **Real-time Data**: Fetch vehicle data from an API
6. **Location Services**: GPS integration for pickup locations
7. **Push Notifications**: Booking confirmations and reminders

## Dependencies

- **react-native**: Core framework
- **expo**: Development platform
- **@react-navigation/native**: Navigation library
- **@react-navigation/bottom-tabs**: Tab navigation
- **expo-vector-icons**: Icon library

## Learning Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Guide](https://reactnavigation.org/)
- [React Hooks Guide](https://react.dev/reference/react)

## Tips for Beginners

1. **Read the code comments** in each file to understand the logic
2. **Try modifying styles** in StyleSheet to see how UI changes
3. **Add console.logs** to understand state changes
4. **Test on multiple platforms** to see responsive behavior
5. **Gradually add features** instead of trying to do everything at once

## Troubleshooting

- **Dependencies not installing?** Try `npm install --legacy-peer-deps`
- **Port 8081 already in use?** Kill the process or use a different port
- **Android emulator not starting?** Check your Android Studio setup
- **iOS simulator issues?** Ensure Xcode is properly installed

## License

This is a learning project created for educational purposes.

---

Happy coding! Start small and gradually build on these concepts. 🚗
