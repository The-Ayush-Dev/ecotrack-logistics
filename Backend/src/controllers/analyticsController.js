import Trip from '../models/Trip.js';
import Driver from '../models/Driver.js';
import Insight from '../models/Insight.js';

// @desc    Get dashboard statistics
// @route   GET /api/analytics/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const totalTrips = await Trip.countDocuments();
    const activeDrivers = await Driver.countDocuments({ status: 'active' });
    
    // Aggregate fuel and CO2
    const aggregate = await Trip.aggregate([
      {
        $group: {
          _id: null,
          totalDistance: { $sum: "$distance" },
          totalFuel: { $sum: "$fuel" },
          totalCO2: { $sum: "$co2" },
          totalRevenue: { $sum: "$cost" },
          avgRating: { $avg: "$rating" }
        }
      }
    ]);

    const stats = aggregate[0] || {
      totalDistance: 0,
      totalFuel: 0,
      totalCO2: 0,
      totalRevenue: 0,
      avgRating: 0
    };

    res.json({
      totalTrips,
      activeDrivers,
      fuelSaved: Math.round(stats.totalFuel * 0.15), // Mock calculation for saved fuel
      co2Reduced: Math.round(stats.totalCO2 * 0.15),
      totalDistance: Math.round(stats.totalDistance),
      avgRating: stats.avgRating ? stats.avgRating.toFixed(1) : 0,
      revenue: stats.totalRevenue,
      efficiency: 92 // Mock static efficiency score
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get insights
// @route   GET /api/analytics/insights
// @access  Private
export const getInsights = async (req, res) => {
  try {
    const insights = await Insight.find().sort({ date: -1 }).limit(10);
    res.json(insights);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
