import TrainingModule from '../models/TrainingModule.js';

// @desc    Get all training modules
// @route   GET /api/training
// @access  Private
export const getTrainingModules = async (req, res) => {
  try {
    const modules = await TrainingModule.find({});
    res.json(modules);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
