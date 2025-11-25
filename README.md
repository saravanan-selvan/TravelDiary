# Travel Diary App (MERN Stack)

A full-featured travel diary web application built with MongoDB, Express.js, React, and Node.js. Users can create, manage, and share their travel experiences with a beautiful, responsive interface.

## Features

### Authentication
- User registration and login with JWT
- Secure password hashing with bcrypt
- Protected routes and automatic token management

### Trip Management
- Create, read, update, and delete trips
- Add multiple images via URL or device uploads (Cloudinary)
- Mark trips as public or private
- Rich trip details with location, date, and description

### Community Features
- Public trip feed for discovering other users' travels
- Search and filter trips by title, description, or location
- View detailed trip information from other users

### User Experience
- Responsive design for mobile and desktop
- Modern, intuitive UI with smooth animations
- Loading states and error handling
- Clean, modular code structure

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling with responsive design

## Project Structure

```
trip/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Trip.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── trips.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Dashboard.js
│   │   │   ├── AddTrip.js
│   │   │   ├── TripDetail.js
│   │   │   └── CommunityFeed.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/travel-diary
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/profile` - Get user profile with trips

### Trips
- `GET /api/trips` - Get user's trips
- `POST /api/trips` - Create new trip
- `GET /api/trips/:id` - Get trip details
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip
- `GET /api/trips/public` - Get public trips for community feed

### Uploads
- `POST /api/uploads/image` - Upload an image file from the device (auth required)

## Usage

1. **Sign Up**: Create a new account with name, email, and password
2. **Login**: Access your account with email and password
3. **Dashboard**: View your profile and all your trips
4. **Add Trip**: Create new trips with title, description, location, date, and images
5. **Trip Details**: View full trip information with images
6. **Community Feed**: Discover public trips from other users
7. **Search & Filter**: Find trips by title, description, or location

## Features in Detail

### Trip Creation
- Rich form with validation
- Multiple image support via URL and Cloudinary-backed device upload
- Public/private visibility options
- Date picker for trip dates

### Community Features
- Browse all public trips
- Search functionality
- Location-based filtering
- User attribution for trips

### Security
- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS configuration

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interfaces
- Optimized for all screen sizes

## Development

### Running Both Servers
To run both frontend and backend simultaneously:

1. Open two terminal windows
2. In the first terminal:
   ```bash
   cd backend
   npm run dev
   ```
3. In the second terminal:
   ```bash
   cd frontend
   npm start
   ```

### Environment Variables
Make sure to set up your environment variables properly:
- Change the JWT_SECRET to a secure random string
- Update MONGODB_URI to your MongoDB connection string
- For production, use environment-specific configurations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
# TravelDiary
# TravelDiary
# TravelDiary
# TravelDiary
# TravelDiary
# TravelDiary
# TravelDiary
