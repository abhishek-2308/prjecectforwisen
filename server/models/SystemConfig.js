import mongoose from 'mongoose';

const systemConfigSchema = new mongoose.Schema({
  cycleStartDate: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model('SystemConfig', systemConfigSchema);
