// Problem 17: Cab Ride Booking System

// Insert 5 ride documents
db.rides.insertMany([
  {
    ride_id: "RIDE101",
    rider_name: "Rahul",
    driver_name: "Suresh",
    pickup_location: "BTM",
    drop_location: "Whitefield",
    ride_date: new Date(), // today
    distance_km: 15,
    fare: 400,
    ride_status: "Completed"
  },
  {
    ride_id: "RIDE102",
    rider_name: "Priya",
    driver_name: "Ravi",
    pickup_location: "Indiranagar",
    drop_location: null,
    ride_date: new Date(), // today
    distance_km: 5,
    fare: 120,
    ride_status: "Requested"
  },
  {
    ride_id: "RIDE103",
    rider_name: "Amit",
    driver_name: "Kiran",
    pickup_location: "Marathahalli",
    drop_location: "Electronic City",
    ride_date: new Date("2024-05-01"),
    distance_km: 18,
    fare: 500,
    ride_status: "Cancelled"
  },
  {
    ride_id: "RIDE104",
    rider_name: "Sneha",
    driver_name: "Manoj",
    pickup_location: "HSR Layout",
    drop_location: "Koramangala",
    ride_date: new Date("2024-07-01"),
    distance_km: 8,
    fare: 200,
    ride_status: "Accepted"
  },
  {
    ride_id: "RIDE105",
    rider_name: "Vikas",
    driver_name: "Arjun",
    pickup_location: "Yelahanka",
    drop_location: "MG Road",
    ride_date: new Date("2024-05-20"),
    distance_km: 20,
    fare: 600,
    ride_status: "Cancelled"
  }
]);


// Find rides with status "Requested" AND ride_date is today
db.rides.find({
  ride_status: "Requested",
  ride_date: {
    $gte: new Date(new Date().setHours(0, 0, 0, 0)),
    $lt: new Date(new Date().setHours(23, 59, 59, 999))
  }
});


// Update ride_status to "Completed" where drop_location is not null
db.rides.updateMany(
  { drop_location: { $ne: null } },
  { $set: { ride_status: "Completed" } }
);


// Delete rides where status = "Cancelled" AND ride_date < 2024-06-01
db.rides.deleteMany({
  ride_status: "Cancelled",
  ride_date: { $lt: new Date("2024-06-01") }
});


// Find rides where distance_km > 10 AND fare > 300
db.rides.find({
  distance_km: { $gt: 10 },
  fare: { $gt: 300 }
});