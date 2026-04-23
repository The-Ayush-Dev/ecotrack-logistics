import express from 'express';
import { getDashboardStats, getInsights } from '../controllers/analyticsController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/stats').get(protect, admin, getDashboardStats);
router.route('/insights').get(protect, getInsights);

export default router;
