import { X, Check, CalendarDays } from 'lucide-react';
import toast from 'react-hot-toast';

const BookingModal = ({ isOpen, onClose, seat, onConfirm }) => {
  if (!isOpen || !seat) return null;

  const handleConfirm = () => {
    if (seat.type === 'floater' && new Date().getHours() < 15) {
      alert("flotetr seats are Only available agter 3 Pm");
      toast.error("flotetr seats are Only available agter 3 Pm");
      onClose();
      return;
    }

    onConfirm(seat);
    toast.custom((t) => (
      <div
        className={`${
          t.visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2'
        } transition-all duration-300 ease-out transform max-w-sm w-full bg-white border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl pointer-events-auto flex overflow-hidden`}
      >
        {/* Magic accent strip */}
        <div className={`w-1.5 ${seat.type === 'floater' ? 'bg-amber-400' : 'bg-emerald-400'}`}></div>
        
        <div className="flex-1 p-4 flex items-center gap-4">
          <div className={`p-2 rounded-xl flex-shrink-0 ${seat.type === 'floater' ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'}`}>
            <Check size={20} strokeWidth={3} />
          </div>
          
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-800 tracking-wide">Seat Confirmed</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Seat <span className="text-slate-800 font-bold">{seat.seatNumber}</span> has been securely booked.
            </p>
          </div>
          
          <button
            onClick={() => toast.dismiss(t.id)}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-xl transition-colors focus:outline-none flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    ), { duration: 3000, id: `booking-${seat.seatNumber}` });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div 
        className="w-full max-w-sm bg-white border border-slate-200 p-6 sm:p-8 rounded-[2rem] shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        {/* Top Gradient Bar */}
        <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${seat.type === 'floater' ? 'from-amber-400 to-orange-400' : 'from-indigo-400 to-purple-500'}`}></div>
        
        {/* Background Accent glow */}
        <div className={`absolute -top-12 -left-12 w-32 h-32 rounded-full blur-[50px] opacity-20 pointer-events-none ${seat.type === 'floater' ? 'bg-amber-300' : 'bg-indigo-300'}`}></div>
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={18} />
        </button>

        <div className="mt-2 text-center relative z-10">
          <div className="flex justify-center mb-4">
            <div className={`p-4 rounded-2xl shadow-sm border border-slate-100 ${seat.type === 'floater' ? 'bg-amber-50' : 'bg-indigo-50'}`}>
               <CalendarDays size={32} className={seat.type === 'floater' ? 'text-amber-500' : 'text-indigo-500'} />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">Confirm Booking</h3>
          <p className="text-slate-500 text-sm">You are about to book the following seat.</p>
          
          {/* Seat Details Box */}
          <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-2">
             <div className="flex justify-between items-center bg-white border border-slate-100 shadow-sm p-3 rounded-xl">
                 <span className="text-slate-500 text-sm font-medium">Seat Number</span>
                 <span className="text-slate-900 text-xl font-bold bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">{seat.seatNumber}</span>
             </div>
             
             <div className="flex justify-between items-center px-2 py-2 mt-1">
                 <span className="text-slate-500 text-sm font-medium">Type</span>
                 <span className="text-slate-700 text-sm font-semibold capitalize bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">{seat.type}</span>
             </div>
             <div className="flex justify-between items-center px-2 py-1">
                 <span className="text-slate-500 text-sm font-medium">Status</span>
                 <span className="text-emerald-600 text-sm font-bold flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Available</span>
             </div>
          </div>
        </div>

        <div className="mt-8 flex gap-3 relative z-10">
           <button 
             onClick={onClose}
             className="flex-1 py-3 px-4 bg-white hover:bg-slate-50 text-slate-600 font-medium rounded-xl transition-all border border-slate-200 shadow-sm hover:shadow-md"
           >
             Cancel
           </button>
           <button 
             onClick={handleConfirm}
             className={`flex-[1.5] py-3 px-4 font-semibold rounded-xl transition-all shadow-md flex justify-center items-center gap-2 ${
               seat.type === 'floater' 
               ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-amber-500/20' 
               : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-indigo-500/30'
             }`}
           >
             <Check size={18} />
             Confirm 
           </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
