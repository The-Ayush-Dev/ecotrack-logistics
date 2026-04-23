import express from 'express';
import { getTrainingModules } from '../controllers/trainingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getTrainingModules);

export default router;
