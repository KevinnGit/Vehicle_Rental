# Vehicle Rental Mobile App

A React Native (Expo) mobile application for browsing and managing vehicle rentals. Built as a learning project demonstrating core React Native concepts.

## Features

- **Vehicle Listing** — Browse vehicles with details (seats, transmission, fuel type, price)
- **Search** — Filter vehicles by name or type in real-time
- **Booking Management** — View and cancel reservations with confirmation dialogs
- **Bottom Tab Navigation** — Switch between Home (vehicles) and Bookings screens
- **Empty States** — Friendly messages when search yields no results or bookings are empty
- **Responsive** — Works on iOS, Android, and Web

## Tech Stack

| Library | Purpose |
|---|---|
| **Expo SDK 54** | Development platform & tooling |
| **React 19** | UI framework |
| **React Native 0.81** | Mobile rendering |
| **React Navigation** | Bottom tab navigator |
| **Expo Vector Icons** | Icon library (MaterialCommunityIcons) |
| **TypeScript** | Type safety |

## Project Structure

```
src/
├── screens/
│   ├── HomeScreen.tsx        # Vehicle listing + search
│   └── BookingsScreen.tsx    # Booking management
├── components/
│   └── VehicleCard.tsx       # Reusable vehicle card
├── data/
│   └── vehicles.ts           # Sample vehicle data
└── types/
    └── index.ts              # TypeScript interfaces
```

## Quick Start

### Prerequisites

- Node.js v18+
- npm or yarn
- Expo Go (mobile) or Xcode/Android Studio (emulator)

### Setup

```bash
npm install
npm start
```

Then press `i` (iOS), `a` (Android), or `w` (web) to launch.

### Scripts

| Script | Description |
|---|---|
| `npm start` | Start Expo dev server |
| `npm run android` | Launch on Android emulator |
| `npm run ios` | Launch on iOS simulator |
| `npm run web` | Launch in web browser |
| `npm test` | Run Jest tests |
| `npx tsc --noEmit` | Type-check without emitting |

## Usage

### Home Screen

- Scroll through the list of available vehicles
- Use the search bar to filter by name or type (e.g., "SUV", "Tesla")
- Tap **Book Now** to initiate a booking

### Bookings Screen

- View all active bookings with status badges (Confirmed / Pending)
- Check rental period and total price
- Tap **Cancel Booking** to remove a reservation (with confirmation)

## Concepts Demonstrated

- **React Hooks** — `useState`, `useMemo`
- **Navigation** — Bottom Tab Navigator with typed route params
- **Components** — Props, composition, reusable UI
- **Lists** — `FlatList` with `ListEmptyComponent`
- **Styling** — `StyleSheet`, Flexbox, shadows/elevation
- **TypeScript** — Interfaces, type imports, strict mode
- **User Feedback** — `Alert` dialogs, search result counters
- **State Management** — Local state with derived data via `useMemo`

## Future Ideas

- Vehicle detail screen with date picker
- Payment integration
- User authentication
- Real API data fetching
- Reviews & ratings
- GPS-based pickup location
- Push notifications

## Troubleshooting

| Problem | Solution |
|---|---|
| `npm install` fails | Try `npm install --legacy-peer-deps` |
| Port conflict (8081) | Kill existing process or use `--port` flag |
| Android emulator won't start | Verify Android Studio / SDK setup |
| iOS simulator issues | Ensure Xcode is installed (macOS only) |

## License

Educational project — free to use and modify.
