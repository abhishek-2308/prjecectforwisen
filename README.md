# Seat Booking System

A Full-Stack MERN + React Application for Managing Hybrid Workforce Seating (50 Seats for 2 Batches of Employees on a 2-Week Cycle).

## Project Structure
- **/client**: React frontend utilizing Vite, TailwindCSS, React Router, React Query.
- **/server**: Node/Express backend with MongoDB/Mongoose.

## Tech Stack
- Frontend: React 18, Vite, Tailwind CSS, Axios, date-fns, react-hot-toast, lucide-react.
- Backend: Node.js, Express, MongoDB (Mongoose), JSON Web Tokens (JWT), bcryptjs.

## Getting Started

### 1. Backend Setup
1. `cd server`
2. Configure your environment variables in `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/seat_booking
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:5173
```
3. Run `npm install`
4. Seed the database (creates mocked users, 50 seats, system configurations, and demo holidays):
   `npm run seed`
5. Start development server: `npm run dev`

### 2. Frontend Setup
1. `cd client`
2. Create `client/.env`:
```
VITE_API_URL=http://localhost:5000/api
```
3. Run `npm install`
4. Start development web server: `npm run dev`

## Implemented Architecture
- `models/`: User, Seat, Booking, Holiday, SystemConfig definitions are created.
- `utils/dateHelpers.js`: Contains logic to decipher current Week Cycle parity (Week 1 / Week 2) and determines each Batch's set designated days.
- Initial boilerplate React application with defined centralized `AuthContext.jsx` created.

**Next implementation step**: Implement Backend API routes for bookings enforcing the strict scheduling rules & implement frontend user interfaces.
