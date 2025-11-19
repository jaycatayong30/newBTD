# CEMD Waste Management System

A comprehensive web-based portal for the City Environmental Management Department (CEMD) of Mandaluyong City, designed for effective waste monitoring, management, and analytics through geo-tagging and real-time tracking.

## Overview

This Next.js application serves as an administrator portal for managing solid waste collection, tracking truck locations, analyzing waste patterns, generating reports, and handling emergency situations. The system supports multiple user roles including super-admin, dispatcher, truck drivers, inspectors, and barangay staff.

## Features

### Core Functionality
- **User Authentication**: Secure login with role-based access control (RBAC)
- **Real-time Monitoring**: Live tracking of waste collection trucks using geo-tagging
- **Dashboard**: Comprehensive overview with key metrics and alerts
- **Route Management**: Plan and assign collection routes to drivers
- **Staff Management**: Manage employees, drivers, and barangay staff
- **Truck Management**: Monitor and manage waste collection vehicles
- **Emergency Response**: Handle and track emergency situations
- **Notification System**: Real-time notifications for system events

### Analytics & Reporting
- **Waste Volume Analysis**: Track monthly waste collection trends
- **Population Impact Analysis**: Correlate population data with waste generation
- **Predictive Analytics**: ML-powered waste volume predictions using TensorFlow
- **Performance Metrics**: Monitor collection efficiency and driver performance
- **Incident Pattern Analysis**: Analyze waste-related incidents by time and location
- **Heatmaps**: Visualize waste collection density and patterns

### Mapping & Geo-Tagging
- **Interactive Maps**: MapLibre GL-powered maps for route visualization
- **Truck Location Tracking**: Real-time GPS tracking of collection vehicles
- **Barangay Breakdowns**: Detailed waste data by barangay
- **Incident Mapping**: Visualize reported incidents on the map

### Administrative Tools
- **Pending Accounts**: Approve new user registrations
- **Report Management**: Handle pending, in-progress, and resolved reports
- **Settings**: System configuration and user preferences
- **Audit Logs**: Track system usage and changes

## Technology Stack

### Frontend
- **Next.js 15**: React framework with App Router
- **React 19**: UI library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **MapLibre GL**: Open-source mapping library
- **ApexCharts**: Interactive charts and graphs

### Backend & Database
- **Supabase**: PostgreSQL database with real-time subscriptions
- **Supabase Auth**: Authentication and authorization

### AI & Analytics
- **TensorFlow.js**: Machine learning for predictions
- **ML Random Forest**: Additional ML algorithms

### Additional Libraries
- **React PDF Renderer**: Generate PDF reports
- **React Google reCAPTCHA**: Bot protection
- **Toastify**: Notification toasts
- **Jotai**: State management
- **Iconify**: Icon library

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cemd-waste-management-system.git
   cd cemd-waste-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Create a `.env.local` file in the root directory
   - Add your Supabase credentials and other environment variables:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
     ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### User Roles
- **Super Admin**: Full system access, analytics, and management
- **Dispatcher**: Route assignment and truck management
- **Truck Driver**: Collection route execution and reporting
- **Inspector**: Field inspections and reporting
- **Barangay Staff**: Local waste management coordination

### Key Workflows
1. **Login**: Access the portal with role-specific credentials
2. **Dashboard**: View system overview and key metrics
3. **Route Planning**: Create and assign collection routes
4. **Real-time Tracking**: Monitor truck locations during collection
5. **Report Generation**: Analyze waste data and generate insights
6. **Emergency Handling**: Respond to and manage emergency situations

## Project Structure

```
cemd-waste-management-system/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Main dashboard pages
│   ├── forgot-password/   # Password recovery
│   └── ...
├── components/            # Reusable UI components
│   ├── atoms/            # Basic UI elements
│   ├── molecule/         # Complex components
│   ├── layouts/          # Page layouts by role
│   └── ...
├── service/              # API service functions
├── hooks/                # Custom React hooks
├── helper/               # Utility functions
├── constant/             # Application constants
└── wrapper/              # Page wrappers
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software developed for the City Environmental Management Department of Mandaluyong City. All rights reserved.

## Support

For technical support or questions, contact:
- Email: mandaluyongcemd@gmail.com
- IT Support: Technical Support Team

## Acknowledgments

- City Environmental Management Department (CEMD) of Mandaluyong City
- Built with Next.js and modern web technologies
- Powered by Supabase for backend services
