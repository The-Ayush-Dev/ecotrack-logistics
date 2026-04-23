import Driver from '../models/Driver.js';

// @desc    Get all drivers
// @route   GET /api/drivers
// @access  Private
export const getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find({}).populate('user', 'name email');
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get driver by ID
// @route   GET /api/drivers/:id
// @access  Private
export const getDriverById = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id).populate('user', 'name email');
    if (driver) {
      res.json(driver);
    } else {
      res.status(404).json({ message: 'Driver not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create new driver profile
// @route   POST /api/drivers
// @access  Private/Admin
export const createDriver = async (req, res) => {
  try {
    const { user, name, phone, vehicle, status, avatar } = req.body;
    const driver = new Driver({
      user,
      name,
      phone,
      vehicle,
      status: status || 'offline',
      avatar
    });
    const createdDriver = await driver.save();
    res.status(201).json(createdDriver);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update driver status
// @route   PUT /api/drivers/:id/status
// @access  Private
export const updateDriverStatus = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (driver) {
      driver.status = req.body.status || driver.status;
      const updatedDriver = await driver.save();
      res.json(updatedDriver);
    } else {
      res.status(404).json({ message: 'Driver not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
