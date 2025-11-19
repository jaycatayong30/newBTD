# CEMD Waste Management System - Backend

A robust REST API backend for the City Environmental Management Department (CEMD) of Mandaluyong City waste management system, built with Node.js, Express, and TypeScript. This backend provides secure endpoints for user management, route planning, truck monitoring, and system administration.

## Overview

This Express.js API serves as the backend for the CEMD waste management portal, handling authentication, data management, and real-time operations. It integrates with Supabase for database operations and supports multiple user roles with role-based access control.

## Features

### Authentication & Authorization
- **JWT-based Authentication**: Secure token-based user authentication
- **Role-based Access Control**: Support for super-admin, dispatcher, truck drivers, inspectors, and barangay staff
- **Password Recovery**: Email-based password reset with code validation
- **Rate Limiting**: Protection against brute force attacks

### User Management
- **User Registration**: Account creation for different user types
- **Account Approval**: Admin approval workflow for new registrations
- **User CRUD Operations**: Create, read, update, and delete user accounts
- **Mobile Registration**: Separate registration flow for mobile app users

### Route Management
- **Route Planning**: Create and manage waste collection routes
- **Schedule Management**: Handle collection schedules and assignments
- **Route Updates**: Modify existing routes and schedules

### Truck Management
- **Vehicle Registration**: Add and manage waste collection trucks
- **Company-based Filtering**: Organize trucks by company affiliation
- **Truck Updates**: Modify truck information and assignments

### Security Features
- **Helmet.js**: Security headers and protections
- **CORS Configuration**: Cross-origin resource sharing setup
- **Input Validation**: Request validation and sanitization
- **Environment Variables**: Secure configuration management

### Automation
- **Scheduled Tasks**: Cron jobs for periodic maintenance tasks
- **Email Notifications**: Automated email sending via Resend

## Technology Stack

### Core Framework
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **TypeScript**: Type-safe JavaScript

### Database & Authentication
- **Supabase**: PostgreSQL database with real-time capabilities
- **Supabase Auth**: Authentication and authorization services

### Security & Middleware
- **Helmet**: Security middleware
- **CORS**: Cross-origin resource sharing
- **Express Rate Limit**: API rate limiting
- **JWT**: JSON Web Tokens for authentication

### Utilities
- **Node-cron**: Task scheduling
- **Resend**: Email service
- **Dotenv**: Environment variable management
- **Body-parser**: Request body parsing

### Development Tools
- **Nodemon**: Development server with auto-restart
- **TS-Node-Dev**: TypeScript development environment

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cemd-waste-management-backend.git
   cd cemd-waste-management-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Create a `.env` file in the root directory
   - Add your environment variables:
     ```
     PORT=3001
     SUPABASE_URL=your_supabase_url
     SUPABASE_ANON_KEY=your_supabase_anon_key
     JWT_SECRET=your_jwt_secret
     RESEND_API_KEY=your_resend_api_key
     ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **For production**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /login` - User login
- `POST /register` - User registration
- `POST /check` - JWT token validation
- `POST /register_mobile` - Mobile app registration
- `POST /request_code` - Request password reset code
- `POST /validate_code` - Validate reset code
- `POST /reset_password` - Reset password

### User Management
- `GET /get_all_users/:position` - Get users by position
- `GET /get_all_users/:position/:company` - Get users by position and company
- `PUT /update_users/:id` - Update user
- `PUT /update_driver` - Update driver information
- `DELETE /delete_user/:id` - Delete user
- `POST /accept_user/:id` - Accept pending user
- `DELETE /reject_user/:id` - Reject pending user

### Route Management
- `POST /create_route` - Create new route
- `PUT /update_route/:id` - Update route
- `GET /get_all_routes` - Get all routes
- `GET /get_all_schedule` - Get all schedules
- `GET /get_route_id` - Get route IDs
- `DELETE /delete_route/:id` - Delete route

### Truck Management
- `POST /create_truck` - Create new truck
- `PUT /update_truck/:id` - Update truck
- `GET /get_all_trucks` - Get all trucks
- `GET /get_trucks/:company` - Get trucks by company
- `DELETE /delete_truck/:id` - Delete truck

## Project Structure

```
cemd-waste-management-backend/
├── controller/            # Route controllers
│   ├── users.controller.ts
│   ├── routes.controller.ts
│   └── trucks.controller.ts
├── service/               # Business logic services
│   ├── users.service.ts
│   ├── routes.service.ts
│   └── trucks.service.ts
├── supabase/              # Database configuration
│   └── supabase.ts
├── types&constants/       # Type definitions and constants
├── utils/                 # Utility functions
├── mail/                  # Email templates and services
├── index.ts               # Application entry point
├── routes.ts              # API route definitions
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── .env                   # Environment variables
```

## Usage

### Starting the Server
```bash
npm run dev  # Development mode with auto-restart
npm start    # Production mode
```

The server will start on the port specified in your `.env` file (default: 3001).

### API Testing
Use tools like Postman or curl to test the endpoints. All endpoints return JSON responses.

Example login request:
```bash
curl -X POST http://localhost:3001/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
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
- Built with Express.js and modern backend technologies
- Powered by Supabase for database services
