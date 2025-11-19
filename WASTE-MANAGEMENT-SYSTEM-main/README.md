# CEMD Waste Management System - Mobile App

A React Native mobile application for the City Environmental Management Department (CEMD) of Mandaluyong City, designed for field operations including real-time reporting, location tracking, and waste collection management.

## Overview

This Expo-based mobile application serves as a field tool for truck drivers, inspectors, and barangay staff to perform their daily operations including:

- Real-time GPS tracking during waste collection routes
- Incident reporting with photo capture
- Route navigation and status updates
- Emergency situation reporting
- Offline data synchronization

## Features

### Core Functionality
- **GPS Tracking**: Real-time location tracking during collection routes
- **Incident Reporting**: Report waste-related incidents with photos and details
- **Route Management**: View assigned routes and update collection status
- **Emergency Alerts**: Send emergency notifications with location data
- **Offline Mode**: Continue operations without internet connectivity
- **Photo Capture**: Attach images to reports and incidents

### User Roles
- **Truck Driver**: Route execution, collection reporting, and location updates
- **Inspector**: Field inspections, incident documentation, and compliance checks
- **Barangay Staff**: Local coordination and community reporting

## Technology Stack

### Mobile Framework
- **Expo**: Framework for universal React applications
- **React Native**: Cross-platform mobile development
- **TypeScript**: Type-safe JavaScript

### Additional Libraries
- **React Navigation**: Navigation and routing
- **AsyncStorage**: Local data persistence
- **Expo Location**: GPS and geolocation services
- **Expo Camera**: Photo capture functionality
- **Expo Notifications**: Push notifications

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup

1. **Navigate to mobile directory**
   ```bash
   cd WASTE-MANAGEMENT-SYSTEM-MOBILE-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Create a `.env` file in the root directory
   - Add your API endpoints and configuration:
     ```
     API_BASE_URL=your_backend_api_url
     SUPABASE_URL=your_supabase_url
     SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. **Start the Expo development server**
   ```bash
   npx expo start
   ```

5. **Run on device/emulator**
   - **Expo Go**: Scan QR code with Expo Go app on your phone
   - **Android Emulator**: Press `a` in terminal to open Android emulator
   - **iOS Simulator**: Press `i` in terminal to open iOS simulator (macOS only)

## Usage

### Getting Started
1. **Login**: Authenticate with your assigned credentials
2. **Permissions**: Grant location and camera permissions when prompted
3. **Dashboard**: View your assigned tasks and current status
4. **Navigation**: Use the bottom tab navigation to access different features

### Key Workflows
- **Route Execution**: Start route, update collection status, end route
- **Incident Reporting**: Capture photos, add details, submit reports
- **Emergency**: Use emergency button for immediate assistance
- **Offline Sync**: Data automatically syncs when connection is restored

## Project Structure

```
mobile-app/
├── app/                    # Expo Router app directory
├── assets/                 # Images, fonts, and other assets
├── components/             # Reusable UI components
├── constants/              # App constants and configuration
├── hooks/                  # Custom React hooks
├── service/                # API service functions
├── utils/                  # Utility functions
└── ...
```

## Contributing

1. Follow the main repository's contribution guidelines
2. Test on both Android and iOS platforms
3. Ensure proper error handling for network issues
4. Follow React Native and Expo best practices

## Support

For technical support or questions, contact:
- Email: mandaluyongcemd@gmail.com
- IT Support: Technical Support Team

## License

This project is proprietary software developed for the City Environmental Management Department of Mandaluyong City. All rights reserved.
