import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
  tripId: { type: String, required: true, unique: true },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver', required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  distance: { type: Number, required: true },
  duration: { type: String, required: true }, // e.g., '2h 45m'
  fuel: { type: Number, required: true },
  co2: { type: Number, required: true },
  cost: { type: Number, required: true },
  status: { type: String, enum: ['completed', 'in_progress', 'cancelled'], default: 'in_progress' },
  date: { type: Date, default: Date.now },
  rating: { type: Number, default: null },
  route: { type: String }
}, {
  timestamps: true
});

const Trip = mongoose.model('Trip', tripSchema);
export default Trip;
