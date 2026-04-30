// Problem 7: Parking Lot Management

// Create collection implicitly + insert initial document
db.parking.insertOne({
  slot_id: "S101",
  floor: 1,
  vehicle_type: "Car",
  is_occupied: false,
  vehicle_number: null
});

// Insert multiple parking slots
db.parking.insertMany([
  {
    slot_id: "S102",
    floor: 1,
    vehicle_type: "Bike",
    is_occupied: true,
    vehicle_number: "KA01AB1234"
  },
  {
    slot_id: "S103",
    floor: 2,
    vehicle_type: "Car",
    is_occupied: false,
    vehicle_number: null
  },
  {
    slot_id: "S104",
    floor: 2,
    vehicle_type: "Bike",
    is_occupied: true,
    vehicle_number: "KA02CD5678"
  },
  {
    slot_id: "S105",
    floor: 3,
    vehicle_type: "Car",
    is_occupied: false,
    vehicle_number: null
  },
  {
    slot_id: "S106",
    floor: 3,
    vehicle_type: "Bike",
    is_occupied: true,
    vehicle_number: "KA03EF9012"
  }
]);

// Retrieve all unoccupied slots
db.parking.find({ is_occupied: false });

// Projection: show only slot_id, floor, vehicle_type
db.parking.find(
  { is_occupied: false },
  { slot_id: 1, floor: 1, vehicle_type: 1, _id: 0 }
);

// Delete a parking slot by slot_id
db.parking.deleteOne({ slot_id: "S102" });