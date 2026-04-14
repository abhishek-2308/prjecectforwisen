import { useState } from 'react';

// Generates a mock 50-seat array
const generateSeats = () => {
  const seats = [];
  for (let i = 1; i <= 50; i++) {
    // Mock status logic for preview
    let status = 'available';
    let type = i <= 40 ? 'fixed' : 'floater';
    let batchId = i <= 20 ? 1 : i <= 40 ? 2 : null;
    
    // Simulate some taken seats, but keep all floaters available
    if ([3, 7, 12, 14, 25, 30].includes(i)) status = 'taken';
    // User's own seat
    if (i === 24) status = 'yours';
    
    seats.push({
      id: i,
      seatNumber: i,
      type,
      batchId,
      status
    });
  }
  return seats;
};

const SeatGrid = ({ onSeatClick }) => {
  const [seats] = useState(generateSeats());

  // Group seats by columns of 10 for layout purposes
  const columns = [[], [], [], [], []];
  seats.forEach((seat, i) => {
    columns[Math.floor(i / 10)].push(seat);
  });

  const getSeatColor = (status, type) => {
    switch (status) {
      case 'yours':
        return 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.4)] border-blue-400 text-white z-10 scale-110';
      case 'taken':
        return 'bg-red-50 border-red-200 text-red-400 cursor-not-allowed opacity-70';
      case 'available':
        if (type === 'floater') {
          return 'bg-amber-50 border-amber-200 hover:bg-amber-100 hover:border-amber-300 text-amber-600 cursor-pointer transition-all transform hover:scale-105 hover:shadow-sm';
        }
        return 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300 text-emerald-600 cursor-pointer transition-all transform hover:scale-105 hover:shadow-sm';
      default:
        return 'bg-white border-slate-200';
    }
  };

  return (
    <div className="w-full flex flex-col items-center select-none">
      {/* Legend */}
      <div className="flex flex-wrap gap-6 mb-10 bg-white/80 backdrop-blur border border-slate-200 shadow-sm py-4 px-8 rounded-full">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-blue-500 shadow-sm shadow-blue-500/50"></div>
          <span className="text-sm font-medium text-slate-700">Your Seat</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border border-emerald-300 bg-emerald-50"></div>
          <span className="text-sm font-medium text-slate-700">Available (Fixed)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border border-amber-300 bg-amber-50"></div>
          <span className="text-sm font-medium text-slate-700">Available (Floater)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border border-red-200 bg-red-50 opacity-70"></div>
          <span className="text-sm font-medium text-slate-700">Taken</span>
        </div>
      </div>

      {/* Grid wrapper */}
      <div className="bg-slate-50/80 p-8 rounded-3xl border border-slate-200 shadow-[inset_0_4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden">
        {/* Subtle grid lines background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.1]"></div>
        
        <div className="flex gap-4 md:gap-8 justify-center relative">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3 md:gap-4">
              {/* Column Header (Squad/Group info) */}
              <div className="text-center font-mono text-xs text-slate-400 tracking-widest mb-2 font-bold">
                {colIdx < 4 ? `SQD ${colIdx + 1}` : 'FLOATER'}
              </div>
              
              {col.map((seat) => (
                <div
                  key={seat.id}
                  onClick={() => seat.status !== 'taken' && onSeatClick?.(seat)}
                  className={`
                    w-12 h-12 md:w-16 md:h-16 rounded-xl border flex items-center justify-center font-mono text-lg font-bold group relative shadow-sm
                    ${getSeatColor(seat.status, seat.type)}
                  `}
                >
                  <span className="relative z-10">{seat.seatNumber}</span>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bottom-full mb-3 left-1/2 -translate-x-1/2 bg-white border border-slate-200 text-slate-800 text-xs whitespace-nowrap px-3 py-1.5 rounded shadow-lg pointer-events-none z-50">
                    Seat {seat.seatNumber} • {seat.type === 'floater' ? 'Floater' : 'Fixed'}
                    {seat.status === 'taken' && ' • Unavailable'}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-white border-r border-b border-slate-200"></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeatGrid;
