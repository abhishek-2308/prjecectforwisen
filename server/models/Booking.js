import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  seatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat', required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  status: { type: String, enum: ['confirmed', 'blocked', 'released'], required: true },
  bookedAt: { type: Date, default: Date.now },
  bookingType: { type: String, enum: ['designated', 'floater', 'non-designated-block'], required: true }
}, { timestamps: true });

// Ensure a user can only have one booking per date
bookingSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.model('Booking', bookingSchema);
