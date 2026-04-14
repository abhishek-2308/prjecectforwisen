import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { useContext, useState } from 'react';
import AuthContext from './context/AuthContext';

// Components & Pages
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SeatGrid from './components/SeatGrid';
import BookingModal from './components/BookingModal';
import MyBookings from './pages/MyBookings';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full"></div></div>;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
};

const BookSeat = () => {
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Book a Seat</h1>
        <p className="text-slate-500 mt-2">Select an available seat for your upcoming days.</p>
      </div>
      <SeatGrid onSeatClick={(seat) => {
         if (seat.type === 'floater' && new Date().getHours() < 15) {
             toast.error("flotetr seats are Only available agter 3 Pm");
             return;
         }
         setSelectedSeat(seat);
         setIsModalOpen(true);
      }} />
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        seat={selectedSeat}
        onConfirm={(seat) => {
           console.log(seat);
           const newBooking = { ...seat, id: Date.now(), bookedAt: new Date().toISOString() };
           const existing = JSON.parse(localStorage.getItem('my_bookings') || '[]');
           localStorage.setItem('my_bookings', JSON.stringify([...existing, newBooking]));
        }}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500/30 selection:text-indigo-900">
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Dashboard />} />
              <Route path="book" element={<BookSeat />} />
              <Route path="my-bookings" element={<MyBookings />} />
              <Route path="admin/dashboard" element={<div className="p-8 text-xl text-indigo-600">Admin Dashboard Configuration Panel</div>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Toaster position="top-right" toastOptions={{ className: 'bg-white border border-slate-200 text-slate-900 shadow-lg rounded-2xl' }} />
      </Router>
    </AuthProvider>
  );
}

export default App;
