# Vehicle Rental App - Project Instructions

This is a simple React Native vehicle rental application built with Expo. It's designed for beginners to learn essential React Native concepts.

## Project Setup Complete ✓

The project is fully scaffolded with:
- React Native and Expo configuration
- Bottom tab navigation
- State management with hooks
- TypeScript support
- Mock vehicle data
- UI components and screens

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Choose your platform:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser

## Project Structure

```
src/
├── screens/          # Application screens
├── components/       # Reusable components
├── data/            # Mock data
└── types/           # TypeScript types

App.tsx             # Main navigation setup
app.json            # Expo configuration
package.json        # Dependencies
```

## Key Files to Explore

- **App.tsx** - Main app entry with navigation
- **src/screens/HomeScreen.tsx** - Vehicle listing with search
- **src/screens/BookingsScreen.tsx** - Bookings management
- **src/components/VehicleCard.tsx** - Reusable component
- **src/types/index.ts** - TypeScript interfaces

## Learning Concepts

- React Hooks (useState)
- Navigation with React Navigation
- Component composition
- State management
- Styling with StyleSheet
- FlatList for efficient rendering
- User interaction handling

## Next Steps

1. Run the app and explore the UI
2. Try modifying vehicle data in `src/data/vehicles.ts`
3. Customize colors and styles in components
4. Add new features like date pickers or filtering
5. Connect to a real backend API

## Helpful Commands

- `npm start` - Start development server
- `npm run android` - Build for Android
- `npm run ios` - Build for iOS
- `npm run web` - Build for web

## Documentation

For more information, see:
- README.md - Complete app documentation
- Code comments in each file
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
