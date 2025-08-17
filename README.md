# YP Club Event Registration App

A React Native mobile application for browsing and registering for events. This app demonstrates modern React Native development practices including navigation, state management, and API integration.

## Features

- Browse upcoming events
- View event details
- Register for events
- View your registered events in the profile section
- Offline support for viewing events
- Responsive design for various screen sizes

## Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for iOS development) or Android Studio (for Android development)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ypclub-reactnative-assessment.git
   cd ypclub-reactnative-assessment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   # Start the Expo development server
   npm start
   ```

4. **Start the mock API server** (in a new terminal window)
   ```bash
   npm run server
   ```

   Or, to run both the app and server concurrently:
   ```bash
   npm run dev
   ```

5. **Run the app**
   - Press `i` to run on iOS Simulator
   - Press `a` to run on Android Emulator
   - Scan the QR code with your device using the Expo Go app

## Project Structure

```
/src
  /components      # Reusable UI components
  /context         # React Context for state management
  /screens         # App screens
  /api             # API service layer
  /utils           # Utility functions
  /assets          # Images, fonts, etc.
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run the app on Android
- `npm run ios` - Run the app on iOS
- `npm run web` - Run the app in a web browser
- `npm run server` - Start the mock API server
- `npm run dev` - Start both the app and mock API server concurrently
- `npm run lint` - Run ESLint

## API Endpoints

The app uses a mock API server with the following endpoints:

- `GET /events` - Get all events
- `GET /events/:id` - Get a specific event
- `POST /registrations` - Register for an event
- `GET /users/:userId/registrations` - Get a user's event registrations

## Technologies Used

- React Native
- Expo
- React Navigation
- React Context API
- Axios for API requests
- Expo Vector Icons

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
