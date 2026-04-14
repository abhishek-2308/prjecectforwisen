import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SeatGrid from '../components/SeatGrid';
import BookingModal from '../components/BookingModal';

const Dashboard = () => {
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleSeatClick = (seat) => {
    if (seat.type === 'floater' && new Date().getHours() < 15) {
       toast.error("flotetr seats are Only available agter 3 Pm");
       alert("flotetr seats are Only available agter 3 Pm");
       return;
    }
    setSelectedSeat(seat);
    setIsModalOpen(true);
  };

  const handleBookFloaterClick = () => {
    if (new Date().getHours() < 15) {
      toast.error("flotetr seats are Only available agter 3 Pm");
      alert("flotetr seats are Only available agter 3 Pm");
      return;
    }
    navigate('/book');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Welcome back!</h1>
        <p className="text-slate-500 mt-2 text-lg">Here is your seating overview for today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric Cards */}
        <div className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-indigo-300 hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full blur-2xl -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Today's Status</span>
          <div className="text-3xl font-bold flex items-center gap-3 text-slate-900">
            <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)]"></span>
            Booked
          </div>
          <p className="text-slate-500 mt-4 text-sm">Seat 24 (Fixed) • Batch 1</p>
        </div>

        <div className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-purple-300 hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-full blur-2xl -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
          <span className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Week Cycle</span>
          <div className="text-3xl font-bold text-slate-900">Week 1</div>
          <p className="text-slate-500 mt-4 text-sm">You are designated for: Mon, Tue, Wed</p>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 shadow-sm p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/50 to-purple-100/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="text-indigo-600 text-sm font-medium uppercase tracking-wider mb-2 relative z-10">Quick Action</span>
          <h3 className="text-2xl font-bold text-slate-900 relative z-10">Need a seat tomorrow?</h3>
          <button 
            onClick={handleBookFloaterClick}
            className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg w-fit shadow-md shadow-indigo-200 transition-all relative z-10"
          >
            Book Floater
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 lg:p-8 mt-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-slate-900">
          <span className="text-indigo-500">#</span> Office Layout (Live)
        </h2>
        
        {/* Placeholder for actual 50-seat grid visually */}
        <div className="w-full flex justify-center py-6">
          <SeatGrid onSeatClick={handleSeatClick} />
        </div>
      </div>
      
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        seat={selectedSeat}
        onConfirm={(seat) => {
           console.log("Confirmed booking for:", seat);
           // Simulate a booking payload and store locally so "My Bookings" can read it
           const newBooking = { ...seat, id: Date.now(), bookedAt: new Date().toISOString() };
           const existing = JSON.parse(localStorage.getItem('my_bookings') || '[]');
           localStorage.setItem('my_bookings', JSON.stringify([...existing, newBooking]));
        }} 
      />
    </div>
  );
};

export default Dashboard;
