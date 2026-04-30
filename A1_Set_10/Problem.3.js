// 1. Create a properties collection and insert one property document
db.properties.insertOne({
  property_id: 1,
  property_name: "Sunrise Apartments",
  city: "Chennai",
  price: 6000000,
  type: "Apartment",
  status: "Available"
});

// 2. Insert multiple property records using insertMany()
db.properties.insertMany([
  {
    property_id: 2,
    property_name: "Green Villa",
    city: "Bangalore",
    price: 8500000,
    type: "Villa",
    status: "Sold"
  },
  {
    property_id: 3,
    property_name: "Ocean View Flat",
    city: "Chennai",
    price: 7500000,
    type: "Apartment",
    status: "Available"
  },
  {
    property_id: 4,
    property_name: "Royal Residency",
    city: "Hyderabad",
    price: 5000000,
    type: "House",
    status: "Available"
  },
  {
    property_id: 5,
    property_name: "Skyline Homes",
    city: "Bangalore",
    price: 9500000,
    type: "Penthouse",
    status: "Pending"
  }
]);

// 3. Retrieve properties where price is greater than 5000000
db.properties.find({ price: { $gt: 5000000 } });

// 4. Find properties in "Chennai" with price greater than 7000000
db.properties.find({
  city: "Chennai",
  price: { $gt: 7000000 }
});

// 5. Display properties where status is not "Available",
// filter by cities (Chennai or Bangalore), and sort by price descending
db.properties.find({
  status: { $ne: "Available" },
  city: { $in: ["Chennai", "Bangalore"] }
}).sort({ price: -1 });