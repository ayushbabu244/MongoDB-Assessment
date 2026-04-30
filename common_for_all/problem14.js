// Problem 14: Vehicle Service Center System

// Insert 5 service records
db.services.insertMany([
  {
    service_id: "SV101",
    customer_name: "Rahul",
    vehicle_number: "KA01AB1234",
    service_type: "Oil Change",
    service_date: new Date("2024-12-20"),
    cost: 400,
    status: "Completed"
  },
  {
    service_id: "SV102",
    customer_name: "Priya",
    vehicle_number: "KA02CD5678",
    service_type: "Repair",
    service_date: new Date("2026-07-15"),
    cost: 1500,
    status: "InProgress"
  },
  {
    service_id: "SV103",
    customer_name: "Amit",
    vehicle_number: "KA03EF9012",
    service_type: "Inspection",
    service_date: new Date("2026-06-10"),
    cost: 700,
    status: "InProgress"
  },
  {
    service_id: "SV104",
    customer_name: "Sneha",
    vehicle_number: "KA04GH3456",
    service_type: "Oil Change",
    service_date: new Date("2023-12-25"),
    cost: 300,
    status: "Completed"
  },
  {
    service_id: "SV105",
    customer_name: "Vikas",
    vehicle_number: "KA05IJ7890",
    service_type: "Repair",
    service_date: new Date("2025-03-01"),
    cost: 2000,
    status: "Scheduled"
  }
]);


// Find records with status "InProgress" AND service_date before 2026-08-01
db.services.find({
  status: "InProgress",
  service_date: { $lt: new Date("2026-08-01") }
});


// Update status to "Completed" where service_date is before 2025-01-01
db.services.updateMany(
  { service_date: { $lt: new Date("2025-01-01") } },
  { $set: { status: "Completed" } }
);


// Delete records where status = "Completed" AND cost < 500
db.services.deleteMany({
  status: "Completed",
  cost: { $lt: 500 }
});


// Find all records sorted by cost (descending)
// Show only customer_name, service_type, cost
db.services.find(
  {},
  { customer_name: 1, service_type: 1, cost: 1, _id: 0 }
).sort({ cost: -1 });