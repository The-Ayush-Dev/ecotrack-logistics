import Trip from '../models/Trip.js';

// @desc    Get all trips
// @route   GET /api/trips
// @access  Private
export const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({}).populate('driver', 'name vehicle');
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get trip by ID
// @route   GET /api/trips/:id
// @access  Private
export const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('driver', 'name vehicle');
    if (trip) {
      res.json(trip);
    } else {
      res.status(404).json({ message: 'Trip not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get trips for logged in driver
// @route   GET /api/trips/mydriver/:driverId
// @access  Private
export const getDriverTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ driver: req.params.driverId });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new trip
// @route   POST /api/trips
// @access  Private/Admin
export const createTrip = async (req, res) => {
  try {
    const trip = new Trip(req.body);
    const createdTrip = await trip.save();
    res.status(201).json(createdTrip);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update trip status
// @route   PUT /api/trips/:id/status
// @access  Private
export const updateTripStatus = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (trip) {
      trip.status = req.body.status || trip.status;
      const updatedTrip = await trip.save();
      res.json(updatedTrip);
    } else {
      res.status(404).json({ message: 'Trip not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
