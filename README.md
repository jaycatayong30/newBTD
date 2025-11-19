# Geo-tagging System for Efficient Solid Waste Monitoring in City Environmental Management Department

A comprehensive, integrated waste management solution for the City Environmental Management Department (CEMD) of Mandaluyong City, consisting of a web portal, mobile application, and backend API. The system enables efficient waste collection monitoring, real-time tracking, analytics, and field operations management.

## System Overview

The CEMD Waste Management System is a multi-platform solution designed to modernize waste collection and management operations. It provides tools for administrators, field staff, and drivers to coordinate waste collection activities, monitor performance, and respond to incidents in real-time.

### System Components

#### 🖥️ **Web Portal** (`WASTE-MANAGEMENT-SYSTEM-main`)
A Next.js-based administrator portal for comprehensive system management and analytics.

#### 📱 **Mobile App** (`WASTE-MANAGEMENT-SYSTEM-MOBILE-main`)
An Expo React Native application for field operations and real-time data collection.

#### ⚙️ **Backend API** (`WASTE-MANAGEMENT-SYSTEM-BACKEND-main`)
A Node.js Express API providing secure data management and business logic.

## Key Features

### 🌍 **Real-time Monitoring**
- GPS tracking of waste collection vehicles
- Live dashboard with key performance indicators
- Real-time incident reporting and response

### 📊 **Analytics & Reporting**
- Waste volume trend analysis
- Population impact correlation
- Predictive analytics using machine learning
- Performance metrics and efficiency tracking

### 🗺️ **Mapping & Geo-Tagging**
- Interactive maps with MapLibre GL
- Heatmaps for waste density visualization
- Route optimization and planning
- Incident mapping and barangay breakdowns

### 👥 **Multi-Role User Management**
- **Super Admin**: Full system access and analytics
- **Dispatcher**: Route assignment and coordination
- **Truck Driver**: Route execution and reporting
- **Inspector**: Field inspections and compliance
- **Barangay Staff**: Local waste management

### 🚨 **Emergency Response**
- Real-time emergency alerts
- Location-based incident tracking
- Coordinated response management

### 🔄 **Offline Capabilities**
- Mobile app offline mode
- Data synchronization when connectivity restored
- Cached route information

## Technology Stack

### Frontend (Web Portal)
- **Next.js 15**: React framework with App Router
- **React 19**: UI library with TypeScript
- **Tailwind CSS**: Utility-first styling
- **MapLibre GL**: Open-source mapping
- **ApexCharts**: Interactive data visualization

### Mobile Application
- **Expo**: Universal React applications
- **React Native**: Cross-platform mobile development
- **React Navigation**: Navigation and routing
- **Expo Location**: GPS and geolocation
- **Expo Camera**: Photo capture functionality

### Backend & Database
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **TypeScript**: Type-safe development
- **Supabase**: PostgreSQL database with real-time subscriptions
- **JWT**: Authentication and authorization

### AI & Analytics
- **TensorFlow.js**: Machine learning predictions
- **ML Random Forest**: Additional ML algorithms

### Additional Technologies
- **React PDF Renderer**: Report generation
- **Resend**: Email notifications
- **Toastify**: User notifications
- **Jotai**: State management

## Project Structure

```
cemd-waste-management-system/
├── WASTE-MANAGEMENT-SYSTEM-main/          # Web Portal (Next.js)
│   ├── app/                               # Next.js app directory
│   ├── components/                        # Reusable UI components
│   ├── service/                           # API service functions
│   ├── hooks/                             # Custom React hooks
│   └── ...
├── WASTE-MANAGEMENT-SYSTEM-MOBILE-main/   # Mobile App (React Native)
│   ├── app/                               # Expo Router app directory
│   ├── assets/                            # Images and assets
│   ├── components/                        # Mobile UI components
│   ├── service/                           # API integration
│   └── ...
└── WASTE-MANAGEMENT-SYSTEM-BACKEND-main/  # Backend API (Node.js)
    ├── controller/                        # Route controllers
    ├── service/                           # Business logic
    ├── supabase/                          # Database configuration
    ├── routes.ts                          # API endpoints
    └── ...
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Git
- For mobile development: Android Studio and/or Xcode

### Quick Start

1. **Clone the repositories**
   ```bash
   git clone https://github.com/your-username/cemd-waste-management-system.git
   cd cemd-waste-management-system
   ```

2. **Setup Backend API**
   ```bash
   cd WASTE-MANAGEMENT-SYSTEM-BACKEND-main
   npm install
   # Configure .env file with Supabase credentials
   npm run dev
   ```

3. **Setup Web Portal**
   ```bash
   cd ../WASTE-MANAGEMENT-SYSTEM-main
   npm install
   # Configure .env.local with API endpoints
   npm run dev
   ```

4. **Setup Mobile App** (Optional)
   ```bash
   cd ../WASTE-MANAGEMENT-SYSTEM-MOBILE-main
   npm install
   # Configure .env with API endpoints
   npx expo start
   ```

### Environment Configuration

Each component requires specific environment variables. Refer to individual README files for detailed configuration:

- [Web Portal Setup](./WASTE-MANAGEMENT-SYSTEM-main/README.md)
- [Mobile App Setup](./WASTE-MANAGEMENT-SYSTEM-MOBILE-main/README.md)
- [Backend API Setup](./WASTE-MANAGEMENT-SYSTEM-BACKEND-main/README.md)

## Usage

### Web Portal
- Access at `http://localhost:3000`
- Login with administrator credentials
- Manage users, routes, trucks, and view analytics

### Mobile App
- Use Expo Go app to scan QR code
- Login with field staff credentials
- Execute routes, report incidents, and track location

### API Endpoints
- Base URL: `http://localhost:3001`
- Authentication, user management, route planning, and truck monitoring endpoints available

## Development Workflow

1. **Backend Development**: Start with API development and database schema
2. **Web Portal**: Implement admin features and analytics dashboard
3. **Mobile App**: Develop field operations and real-time features
4. **Integration**: Connect all components through shared API
5. **Testing**: Comprehensive testing across all platforms

## Contributing

1. Fork the respective repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain consistent code style across all components
- Test on multiple platforms (web, Android, iOS)
- Ensure proper error handling and user feedback
- Document API changes and new features

## Deployment

### Backend API
- Deploy to cloud platforms (Vercel, Railway, AWS)
- Configure production environment variables
- Set up database backups and monitoring

### Web Portal
- Deploy to Vercel or Netlify
- Configure build settings and environment variables
- Enable CDN for static assets

### Mobile App
- Build for app stores using EAS Build
- Configure app store metadata
- Set up push notifications and deep linking

## License

This project is proprietary software developed for the City Environmental Management Department of Mandaluyong City. All rights reserved.

## Support

For technical support or questions, contact:
- Email: mandaluyongcemd@gmail.com
- IT Support: Technical Support Team

## Acknowledgments

- City Environmental Management Department (CEMD) of Mandaluyong City
- Built with modern web and mobile technologies
- Powered by Supabase for backend services
- Community contributions and open-source libraries

---

*For detailed documentation on each component, please refer to the individual README files in their respective directories.*
