// Problem 26: Food Delivery Rider Tracking System

// Insert 5 rider documents
db.riders.insertMany([
  {
    rider_id: "R101",
    rider_name: "Rahul",
    city: "Bangalore",
    vehicle_type: "Bike",
    total_deliveries: 25,
    average_rating: 4.7,
    current_status: "Available",
    earnings_today: 500,
    delivery_history: ["O101", "O102", "O103"]
  },
  {
    rider_id: "R102",
    rider_name: "Priya",
    city: "Mumbai",
    vehicle_type: "Scooter",
    total_deliveries: 10,
    average_rating: 4.3,
    current_status: "Busy",
    earnings_today: 300,
    delivery_history: ["O104", "O105"]
  },
  {
    rider_id: "R103",
    rider_name: "Amit",
    city: "Delhi",
    vehicle_type: "Bike",
    total_deliveries: 0,
    average_rating: 4.0,
    current_status: "Offline",
    earnings_today: 0,
    delivery_history: []
  },
  {
    rider_id: "R104",
    rider_name: "Sneha",
    city: "Hyderabad",
    vehicle_type: "Scooter",
    total_deliveries: 30,
    average_rating: 4.8,
    current_status: "Available",
    earnings_today: 700,
    delivery_history: ["O106", "O107", "O108", "O109"]
  },
  {
    rider_id: "R105",
    rider_name: "Vikas",
    city: "Chennai",
    vehicle_type: "Bike",
    total_deliveries: 5,
    average_rating: 4.2,
    current_status: "Offline",
    earnings_today: 100,
    delivery_history: ["O110"]
  }
]);


// Find riders where current_status = "Available" AND average_rating > 4.5
db.riders.find({
  current_status: "Available",
  average_rating: { $gt: 4.5 }
});


// Update earnings_today +100 where total_deliveries > 20
db.riders.updateMany(
  { total_deliveries: { $gt: 20 } },
  { $inc: { earnings_today: 100 } }
);


// Delete riders where current_status = "Offline" AND total_deliveries = 0
db.riders.deleteMany({
  current_status: "Offline",
  total_deliveries: 0
});


// Create multikey index on delivery_history array
db.riders.createIndex({ delivery_history: 1 });