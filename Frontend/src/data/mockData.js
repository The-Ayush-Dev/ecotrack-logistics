// ===== Drivers Data =====
export const drivers = [
  { id: 1, name: 'Rajesh Kumar', avatar: '🧑‍✈️', phone: '+91 98765 43210', vehicle: 'MH-12-AB-1234', status: 'active', trips: 156, rating: 4.8, fuelSaved: 234, co2Reduced: 89, joinDate: '2024-03-15' },
  { id: 2, name: 'Priya Sharma', avatar: '👩‍✈️', phone: '+91 87654 32109', vehicle: 'MH-14-CD-5678', status: 'active', trips: 203, rating: 4.9, fuelSaved: 312, co2Reduced: 120, joinDate: '2024-01-22' },
  { id: 3, name: 'Amit Patel', avatar: '🧑‍✈️', phone: '+91 76543 21098', vehicle: 'MH-04-EF-9012', status: 'on_trip', trips: 89, rating: 4.5, fuelSaved: 145, co2Reduced: 56, joinDate: '2024-06-10' },
  { id: 4, name: 'Sunita Deshmukh', avatar: '👩‍✈️', phone: '+91 65432 10987', vehicle: 'MH-20-GH-3456', status: 'offline', trips: 178, rating: 4.7, fuelSaved: 267, co2Reduced: 102, joinDate: '2024-02-28' },
  { id: 5, name: 'Vikram Singh', avatar: '🧑‍✈️', phone: '+91 54321 09876', vehicle: 'MH-01-IJ-7890', status: 'active', trips: 234, rating: 4.6, fuelSaved: 389, co2Reduced: 148, joinDate: '2023-11-05' },
  { id: 6, name: 'Meera Joshi', avatar: '👩‍✈️', phone: '+91 43210 98765', vehicle: 'MH-03-KL-2345', status: 'on_trip', trips: 145, rating: 4.8, fuelSaved: 198, co2Reduced: 76, joinDate: '2024-04-18' },
  { id: 7, name: 'Rahul Verma', avatar: '🧑‍✈️', phone: '+91 32109 87654', vehicle: 'MH-09-MN-6789', status: 'active', trips: 312, rating: 4.9, fuelSaved: 456, co2Reduced: 175, joinDate: '2023-08-12' },
  { id: 8, name: 'Anita Kulkarni', avatar: '👩‍✈️', phone: '+91 21098 76543', vehicle: 'MH-15-OP-0123', status: 'offline', trips: 67, rating: 4.3, fuelSaved: 98, co2Reduced: 38, joinDate: '2024-09-01' },
];

// ===== Trips Data =====
export const trips = [
  { id: 'TRP-001', driver: 'Rajesh Kumar', driverId: 1, from: 'Mumbai', to: 'Pune', distance: 148, duration: '2h 45m', fuel: 12.5, co2: 28.8, cost: 1850, status: 'completed', date: '2025-03-25', rating: 4.8, route: 'Mumbai-Expressway' },
  { id: 'TRP-002', driver: 'Priya Sharma', driverId: 2, from: 'Pune', to: 'Nashik', distance: 212, duration: '3h 30m', fuel: 18.2, co2: 41.9, cost: 2650, status: 'completed', date: '2025-03-25', rating: 4.9, route: 'NH-60' },
  { id: 'TRP-003', driver: 'Amit Patel', driverId: 3, from: 'Mumbai', to: 'Surat', distance: 284, duration: '4h 15m', fuel: 24.1, co2: 55.4, cost: 3200, status: 'in_progress', date: '2025-03-26', rating: null, route: 'NH-48' },
  { id: 'TRP-004', driver: 'Vikram Singh', driverId: 5, from: 'Nagpur', to: 'Aurangabad', distance: 456, duration: '7h 20m', fuel: 38.5, co2: 88.6, cost: 5100, status: 'completed', date: '2025-03-24', rating: 4.6, route: 'NH-361' },
  { id: 'TRP-005', driver: 'Meera Joshi', driverId: 6, from: 'Pune', to: 'Kolhapur', distance: 232, duration: '3h 50m', fuel: 19.8, co2: 45.5, cost: 2800, status: 'in_progress', date: '2025-03-26', rating: null, route: 'NH-48' },
  { id: 'TRP-006', driver: 'Rahul Verma', driverId: 7, from: 'Mumbai', to: 'Nashik', distance: 167, duration: '2h 55m', fuel: 14.2, co2: 32.7, cost: 2100, status: 'completed', date: '2025-03-23', rating: 4.9, route: 'Mumbai-Nashik Expressway' },
  { id: 'TRP-007', driver: 'Sunita Deshmukh', driverId: 4, from: 'Aurangabad', to: 'Pune', distance: 238, duration: '4h 00m', fuel: 20.3, co2: 46.7, cost: 2950, status: 'completed', date: '2025-03-22', rating: 4.7, route: 'NH-52' },
  { id: 'TRP-008', driver: 'Rajesh Kumar', driverId: 1, from: 'Pune', to: 'Goa', distance: 456, duration: '7h 30m', fuel: 38.8, co2: 89.2, cost: 5400, status: 'completed', date: '2025-03-21', rating: 4.8, route: 'NH-48' },
  { id: 'TRP-009', driver: 'Priya Sharma', driverId: 2, from: 'Mumbai', to: 'Ahmedabad', distance: 524, duration: '8h 15m', fuel: 44.5, co2: 102.4, cost: 6200, status: 'completed', date: '2025-03-20', rating: 4.9, route: 'NH-48' },
  { id: 'TRP-010', driver: 'Anita Kulkarni', driverId: 8, from: 'Nashik', to: 'Mumbai', distance: 167, duration: '3h 10m', fuel: 15.1, co2: 34.7, cost: 2200, status: 'cancelled', date: '2025-03-19', rating: null, route: 'Mumbai-Nashik Expressway' },
];

// ===== Analytics Data =====
export const fuelTrendData = [
  { month: 'Oct', consumption: 2400, saved: 380 },
  { month: 'Nov', consumption: 2210, saved: 420 },
  { month: 'Dec', consumption: 2500, saved: 350 },
  { month: 'Jan', consumption: 1980, saved: 510 },
  { month: 'Feb', consumption: 1850, saved: 580 },
  { month: 'Mar', consumption: 1720, saved: 640 },
];

export const tripsPerDay = [
  { day: 'Mon', trips: 45 },
  { day: 'Tue', trips: 52 },
  { day: 'Wed', trips: 49 },
  { day: 'Thu', trips: 63 },
  { day: 'Fri', trips: 58 },
  { day: 'Sat', trips: 38 },
  { day: 'Sun', trips: 25 },
];

export const emissionsData = [
  { month: 'Oct', emissions: 1200, target: 1400 },
  { month: 'Nov', emissions: 1100, target: 1350 },
  { month: 'Dec', emissions: 1300, target: 1300 },
  { month: 'Jan', emissions: 980, target: 1250 },
  { month: 'Feb', emissions: 870, target: 1200 },
  { month: 'Mar', emissions: 760, target: 1150 },
];

// ===== Dashboard Stats =====
export const dashboardStats = {
  totalTrips: 1847,
  fuelSaved: 2456,
  co2Reduced: 945,
  activeDrivers: 24,
  totalDistance: 78432,
  avgRating: 4.7,
  revenue: 2450000,
  efficiency: 92,
};

// ===== Training Modules =====
export const trainingModules = [
  { id: 1, title: 'Eco-Driving Fundamentals', description: 'Learn the basics of fuel-efficient driving techniques', duration: '45 min', level: 'Beginner', progress: 100, lessons: 8, icon: '🌱' },
  { id: 2, title: 'Route Optimization', description: 'Master route planning for minimum fuel consumption', duration: '1h 20m', level: 'Intermediate', progress: 65, lessons: 12, icon: '🗺️' },
  { id: 3, title: 'Vehicle Maintenance Tips', description: 'Keep your vehicle in top condition for better mileage', duration: '35 min', level: 'Beginner', progress: 40, lessons: 6, icon: '🔧' },
  { id: 4, title: 'Advanced Fuel Analytics', description: 'Understanding fuel data and making smart decisions', duration: '2h', level: 'Advanced', progress: 15, lessons: 15, icon: '📊' },
  { id: 5, title: 'Safety & Compliance', description: 'Essential safety protocols and regulatory compliance', duration: '1h', level: 'Beginner', progress: 80, lessons: 10, icon: '🛡️' },
  { id: 6, title: 'Carbon Footprint Reduction', description: 'Strategies to minimize environmental impact', duration: '50 min', level: 'Intermediate', progress: 0, lessons: 8, icon: '🌍' },
];

// ===== Smart Insights =====
export const insights = [
  { id: 1, text: 'You saved 12% more fuel this week compared to last week', type: 'positive', icon: '📈' },
  { id: 2, text: 'Optimal route detected for Mumbai-Pune via Expressway', type: 'info', icon: '🗺️' },
  { id: 3, text: 'CO₂ emissions reduced by 18% this month', type: 'positive', icon: '🌿' },
  { id: 4, text: '3 drivers need eco-driving refresher training', type: 'warning', icon: '⚠️' },
];

// Simulate API delay
export const simulateApiCall = (data, delay = 800) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};
