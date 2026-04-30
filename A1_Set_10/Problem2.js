// 1. Create a bookings collection and insert one booking document
db.bookings.insertOne({
  booking_id: 1,
  passenger_name: "Vijay",
  train_number: "12627",
  seat_number: "A1-15",
  fare: 1200,
  status: "Waiting"
});

// 2. Insert multiple booking records using insertMany()
db.bookings.insertMany([
  {
    booking_id: 2,
    passenger_name: "Amit",
    train_number: "12628",
    seat_number: "B2-10",
    fare: 800,
    status: "Waiting"
  },
  {
    booking_id: 3,
    passenger_name: "Rahul",
    train_number: "12629",
    seat_number: "C1-05",
    fare: 2000,
    status: "Confirmed"
  },
  {
    booking_id: 4,
    passenger_name: "Sneha",
    train_number: "12630",
    seat_number: "D3-12",
    fare: 500,
    status: "Waiting"
  },
  {
    booking_id: 5,
    passenger_name: "Priya",
    train_number: "12631",
    seat_number: "E1-08",
    fare: 1500,
    status: "Cancelled"
  }
]);

// 3. Update the status of passenger "Vijay" to "Confirmed"
db.bookings.updateOne(
  { passenger_name: "Vijay" },
  { $set: { status: "Confirmed" } }
);

// 4. Update all bookings where status is "Waiting" to "Confirmed"
db.bookings.updateMany(
  { status: "Waiting" },
  { $set: { status: "Confirmed" } }
);

// 5. Delete bookings where fare is less than 150
db.bookings.deleteMany({ fare: { $lt: 150 } });

// Retrieve bookings where fare is greater than 1000
db.bookings.find({ fare: { $gt: 1000 } });