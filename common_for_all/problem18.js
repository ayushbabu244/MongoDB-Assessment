// Problem 18: Gym Equipment Maintenance Tracker

// Insert 5 equipment documents
db.equipment.insertMany([
  {
    equip_id: "E101",
    equip_name: "Treadmill",
    category: "Cardio",
    purchase_date: new Date("2018-05-01"),
    last_maintenance_date: new Date("2025-02-01"),
    next_maintenance_date: new Date("2026-02-01"),
    condition: "Good"
  },
  {
    equip_id: "E102",
    equip_name: "Dumbbell Set",
    category: "Strength",
    purchase_date: new Date("2014-03-15"),
    last_maintenance_date: new Date("2024-01-10"),
    next_maintenance_date: new Date("2025-01-10"),
    condition: "OutOfOrder"
  },
  {
    equip_id: "E103",
    equip_name: "Exercise Bike",
    category: "Cardio",
    purchase_date: new Date("2020-07-20"),
    last_maintenance_date: new Date("2025-03-10"),
    next_maintenance_date: new Date("2026-03-10"),
    condition: "NeedsService"
  },
  {
    equip_id: "E104",
    equip_name: "Bench Press",
    category: "Strength",
    purchase_date: new Date("2016-09-10"),
    last_maintenance_date: new Date("2023-12-01"),
    next_maintenance_date: new Date("2024-12-01"),
    condition: "OutOfOrder"
  },
  {
    equip_id: "E105",
    equip_name: "Elliptical",
    category: "Cardio",
    purchase_date: new Date("2019-11-25"),
    last_maintenance_date: new Date("2025-05-01"),
    next_maintenance_date: new Date("2026-05-01"),
    condition: "NeedsService"
  }
]);


// Find equipment where condition is "NeedsService" OR "OutOfOrder"
db.equipment.find({
  condition: { $in: ["NeedsService", "OutOfOrder"] }
});


// Update condition to "Good" where last_maintenance_date > 2025-01-01
db.equipment.updateMany(
  { last_maintenance_date: { $gt: new Date("2025-01-01") } },
  { $set: { condition: "Good" } }
);


// Delete equipment where purchase_date < 2015-01-01 AND condition = "OutOfOrder"
db.equipment.deleteMany({
  purchase_date: { $lt: new Date("2015-01-01") },
  condition: "OutOfOrder"
});


// Find all equipment sorted by next_maintenance_date (ascending)
db.equipment.find().sort({ next_maintenance_date: 1 });