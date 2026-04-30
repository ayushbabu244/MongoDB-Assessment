// Problem 22: Travel Itinerary Planner

// Insert 5 itinerary documents
db.itineraries.insertMany([
  {
    itinerary_id: "IT101",
    customer_name: "Rahul",
    destination: "Manali",
    trip_start_date: new Date("2026-06-01"),
    trip_end_date: new Date("2026-06-07"),
    budget: 60000,
    activities: ["Trekking", "Sightseeing"],
    hotel_name: "Snow View",
    booking_status: "Confirmed"
  },
  {
    itinerary_id: "IT102",
    customer_name: "Priya",
    destination: "Goa",
    trip_start_date: new Date("2023-12-01"),
    trip_end_date: new Date("2023-12-05"),
    budget: 40000,
    activities: ["Beach", "Water Sports"],
    hotel_name: "Sea Breeze",
    booking_status: "Cancelled"
  },
  {
    itinerary_id: "IT103",
    customer_name: "Amit",
    destination: "Ladakh",
    trip_start_date: new Date("2026-07-10"),
    trip_end_date: new Date("2026-07-20"),
    budget: 80000,
    activities: ["Trekking", "Camping"],
    hotel_name: "Mountain Stay",
    booking_status: "Confirmed"
  },
  {
    itinerary_id: "IT104",
    customer_name: "Sneha",
    destination: "Kerala",
    trip_start_date: new Date("2025-01-10"),
    trip_end_date: new Date("2025-01-15"),
    budget: 30000,
    activities: ["Boating", "Sightseeing"],
    hotel_name: "Backwater Resort",
    booking_status: "Pending"
  },
  {
    itinerary_id: "IT105",
    customer_name: "Vikas",
    destination: "Rishikesh",
    trip_start_date: new Date("2023-11-01"),
    trip_end_date: new Date("2023-11-06"),
    budget: 55000,
    activities: ["Rafting", "Trekking"],
    hotel_name: "River View",
    booking_status: "Confirmed"
  }
]);


// Find itineraries where booking_status = "Confirmed" AND budget > 50000
db.itineraries.find({
  booking_status: "Confirmed",
  budget: { $gt: 50000 }
});


// Update booking_status to "Cancelled" where trip_start_date < today
db.itineraries.updateMany(
  { trip_start_date: { $lt: new Date() } },
  { $set: { booking_status: "Cancelled" } }
);


// Delete itineraries where booking_status = "Cancelled" AND trip_end_date < 2024-01-01
db.itineraries.deleteMany({
  booking_status: "Cancelled",
  trip_end_date: { $lt: new Date("2024-01-01") }
});


// Find itineraries where activities array contains "Trekking"
db.itineraries.find({
  activities: "Trekking"
});