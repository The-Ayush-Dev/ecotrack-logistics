import mongoose from 'mongoose';

const trainingModuleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  lessons: { type: Number, required: true },
  icon: { type: String },
}, {
  timestamps: true
});

const TrainingModule = mongoose.model('TrainingModule', trainingModuleSchema);
export default TrainingModule;
