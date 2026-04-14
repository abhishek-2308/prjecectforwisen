import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['employee', 'admin'], default: 'employee' },
  batchId: { type: Number, enum: [1, 2] },
  squadId: { type: Number }, // 1 to 5 per batch
  assignedSeatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
