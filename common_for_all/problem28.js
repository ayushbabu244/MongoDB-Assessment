// Problem 28: Event Ticket Booking System

// Insert 5 booking documents
db.bookings.insertMany([
  {
    booking_id: "B101",
    event_name: "Music Fest",
    event_date: new Date("2026-11-10"),
    venue: "Bangalore",
    customer_name: "Rahul",
    ticket_type: "VIP",
    number_of_tickets: 2,
    total_price: 5000,
    booking_date: new Date("2026-05-01"),
    payment_status: "Paid"
  },
  {
    booking_id: "B102",
    event_name: "Tech Conference",
    event_date: new Date("2026-09-15"),
    venue: "Hyderabad",
    customer_name: "Priya",
    ticket_type: "General",
    number_of_tickets: 1,
    total_price: 1500,
    booking_date: new Date("2023-12-01"),
    payment_status: "Pending"
  },
  {
    booking_id: "B103",
    event_name: "Food Carnival",
    event_date: new Date("2026-12-01"),
    venue: "Mumbai",
    customer_name: "Amit",
    ticket_type: "Student",
    number_of_tickets: 3,
    total_price: 3000,
    booking_date: new Date("2026-06-10"),
    payment_status: "Paid"
  },
  {
    booking_id: "B104",
    event_name: "Music Fest",
    event_date: new Date("2023-05-01"),
    venue: "Delhi",
    customer_name: "Sneha",
    ticket_type: "General",
    number_of_tickets: 2,
    total_price: 2000,
    booking_date: new Date("2023-04-01"),
    payment_status: "Paid"
  },
  {
    booking_id: "B105",
    event_name: "Art Expo",
    event_date: new Date("2026-08-01"),
    venue: "Chennai",
    customer_name: "Vikas",
    ticket_type: "VIP",
    number_of_tickets: 1,
    total_price: 2500,
    booking_date: new Date("2025-01-01"),
    payment_status: "Refunded"
  }
]);


// Find bookings where event_date > 2026-10-01 AND payment_status = "Paid"
db.bookings.find({
  event_date: { $gt: new Date("2026-10-01") },
  payment_status: "Paid"
});


// Update payment_status to "Refunded" where event_date < today AND payment_status = "Paid"
db.bookings.updateMany(
  {
    event_date: { $lt: new Date() },
    payment_status: "Paid"
  },
  { $set: { payment_status: "Refunded" } }
);


// Delete bookings where payment_status = "Pending" AND booking_date < 2024-01-01
db.bookings.deleteMany({
  payment_status: "Pending",
  booking_date: { $lt: new Date("2024-01-01") }
});


// Aggregation: total number_of_tickets sold per event_name
db.bookings.aggregate([
  {
    $group: {
      _id: "$event_name",
      total_tickets: { $sum: "$number_of_tickets" }
    }
  }
]);