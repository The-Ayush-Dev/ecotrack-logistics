import mongoose from 'mongoose';

const driverSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  avatar: { type: String, default: '🧑‍✈️' },
  phone: { type: String, required: true },
  vehicle: { type: String, required: true },
  status: { type: String, enum: ['active', 'on_trip', 'offline'], default: 'offline' },
  trips: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  fuelSaved: { type: Number, default: 0 },
  co2Reduced: { type: Number, default: 0 },
  joinDate: { type: Date, default: Date.now }
}, {
  timestamps: true
});

const Driver = mongoose.model('Driver', driverSchema);
export default Driver;
