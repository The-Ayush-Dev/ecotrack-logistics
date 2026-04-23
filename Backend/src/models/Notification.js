import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  time: { type: String },
  read: { type: Boolean, default: false },
  type: { type: String, enum: ['info', 'success', 'warning', 'danger'], default: 'info' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional: If linked to specific user
  createdAt: { type: Date, default: Date.now }
});

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
