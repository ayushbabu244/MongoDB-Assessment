// Problem 9: Courier Parcel Tracker

// Insert one parcel document (collection created automatically)
db.parcels.insertOne({
  parcel_id: "P101",
  sender_name: "Rahul",
  receiver_name: "Amit",
  weight: 2.5,
  shipping_cost: 150,
  booking_date: new Date("2026-04-01"),
  delivery_status: "Pending"
});


// Insert multiple parcel records
db.parcels.insertMany([
  {
    parcel_id: "P102",
    sender_name: "Priya",
    receiver_name: "Kiran",
    weight: 1.2,
    shipping_cost: 100,
    booking_date: new Date("2026-04-02"),
    delivery_status: "Shipped"
  },
  {
    parcel_id: "P103",
    sender_name: "Anita",
    receiver_name: "Ravi",
    weight: 3.0,
    shipping_cost: 200,
    booking_date: new Date("2026-04-03"),
    delivery_status: "Pending"
  },
  {
    parcel_id: "P104",
    sender_name: "Karan",
    receiver_name: "Sneha",
    weight: 2.0,
    shipping_cost: 180,
    booking_date: new Date("2026-04-04"),
    delivery_status: "Delivered"
  },
  {
    parcel_id: "P105",
    sender_name: "Neha",
    receiver_name: "Vikas",
    weight: 1.5,
    shipping_cost: 120,
    booking_date: new Date("2026-04-05"),
    delivery_status: "Pending"
  },
  {
    parcel_id: "P106",
    sender_name: "Arjun",
    receiver_name: "Meena",
    weight: 2.8,
    shipping_cost: 170,
    booking_date: new Date("2026-04-06"),
    delivery_status: "Shipped"
  }
]);


// Retrieve all parcels with delivery_status "Pending"
db.parcels.find({ delivery_status: "Pending" });


// Projection: show only sender_name, receiver_name, shipping_cost
db.parcels.find(
  { delivery_status: "Pending" },
  { sender_name: 1, receiver_name: 1, shipping_cost: 1, _id: 0 }
);


// Delete a parcel based on parcel_id
db.parcels.deleteOne({ parcel_id: "P102" });