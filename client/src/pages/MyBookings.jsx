import { useState, useEffect } from 'react';
import { Ticket, Calendar, Trash2, ShieldCheck, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  // Fetch bookings from LocalStorage for now
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('my_bookings') || '[]');
    setBookings(saved);
  }, []);

  const handleCancelBooking = (bookingId) => {
    const updated = bookings.filter((b) => b.id !== bookingId);
    setBookings(updated);
    localStorage.setItem('my_bookings', JSON.stringify(updated));
    toast.success('Booking cancelled successfully', {
      style: { background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Your Upcoming Bookings</h1>
        <p className="text-slate-500 mt-2 text-lg">Manage or review all your active seat reservations.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white border border-slate-200 shadow-sm p-12 rounded-2xl flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <Ticket className="text-slate-400 w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">No Active Bookings</h3>
          <p className="text-slate-500 mt-2">You haven't reserved any seats yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white border border-slate-200 shadow-sm p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-indigo-300 hover:shadow-md transition-all">
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${booking.type === 'floater' ? 'from-amber-400 to-orange-500' : 'from-indigo-400 to-purple-500'}`}></div>
              
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-xl ${booking.type === 'floater' ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'}`}>
                  {booking.type === 'floater' ? <Star size={24} /> : <ShieldCheck size={24} />}
                </div>
                <div className="text-right">
                  <span className="text-slate-400 text-xs font-medium uppercase tracking-wider block">Seat No</span>
                  <span className="text-3xl font-black text-slate-900">{booking.seatNumber}</span>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="text-slate-400" size={16} />
                  <span className="text-slate-700 font-medium">{new Date(booking.bookedAt).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric'})}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-4 h-4 rounded-full border-2 border-slate-200 flex items-center justify-center"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div></div>
                  <span className="text-slate-700 font-medium capitalize">{booking.type} Seat</span>
                </div>
              </div>

              <button 
                onClick={() => handleCancelBooking(booking.id)}
                className="mt-8 w-full py-2.5 bg-red-50 border border-red-100 hover:bg-red-100 hover:border-red-200 text-red-500 hover:text-red-600 rounded-xl transition-all flex items-center justify-center gap-2 font-medium"
              >
                <Trash2 size={16} /> Cancel Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
