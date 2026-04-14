import mongoose from 'mongoose';

const seatSchema = new mongoose.Schema({
  seatNumber: { type: Number, required: true, unique: true, min: 1, max: 50 },
  type: { type: String, enum: ['fixed', 'floater'], required: true },
  batchId: { type: Number, enum: [1, 2, null], default: null }, // Only for fixed
  squadId: { type: Number, default: null } // Only for fixed
}, { timestamps: true });

export default mongoose.model('Seat', seatSchema);
