import mongoose from 'mongoose';

const insightSchema = new mongoose.Schema({
  text: { type: String, required: true },
  type: { type: String, enum: ['positive', 'info', 'warning', 'danger'], required: true },
  icon: { type: String },
  date: { type: Date, default: Date.now }
}, {
  timestamps: true
});

const Insight = mongoose.model('Insight', insightSchema);
export default Insight;
