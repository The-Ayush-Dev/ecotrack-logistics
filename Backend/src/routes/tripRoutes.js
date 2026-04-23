import express from 'express';
import { getTrips, getTripById, getDriverTrips, createTrip, updateTripStatus } from '../controllers/tripController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getTrips)
  .post(protect, admin, createTrip);

router.route('/mydriver/:driverId')
  .get(protect, getDriverTrips);

router.route('/:id')
  .get(protect, getTripById);

router.route('/:id/status')
  .put(protect, updateTripStatus);

export default router;
