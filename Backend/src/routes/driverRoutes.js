import express from 'express';
import { getDrivers, getDriverById, createDriver, updateDriverStatus } from '../controllers/driverController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getDrivers)
  .post(protect, admin, createDriver);

router.route('/:id')
  .get(protect, getDriverById);

router.route('/:id/status')
  .put(protect, updateDriverStatus);

export default router;
