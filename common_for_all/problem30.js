// Problem 30: Manufacturing Defect Tracking System

// Insert 5 defect records
db.defects.insertMany([
  {
    defect_id: "D101",
    product_name: "ProductA",
    batch_number: "B001",
    defect_type: "Functional",
    detection_date: new Date("2025-01-10"),
    severity: "High",
    quantity_affected: 50,
    root_cause: "Wiring issue",
    status: "Open",
    resolution_date: null
  },
  {
    defect_id: "D102",
    product_name: "ProductB",
    batch_number: "B002",
    defect_type: "Cosmetic",
    detection_date: new Date("2021-12-01"),
    severity: "Low",
    quantity_affected: 20,
    root_cause: "Paint issue",
    status: "Resolved",
    resolution_date: new Date("2022-01-01")
  },
  {
    defect_id: "D103",
    product_name: "ProductC",
    batch_number: "B003",
    defect_type: "Safety",
    detection_date: new Date("2025-03-15"),
    severity: "High",
    quantity_affected: 10,
    root_cause: null,
    status: "Investigating",
    resolution_date: null
  },
  {
    defect_id: "D104",
    product_name: "ProductD",
    batch_number: "B004",
    defect_type: "Functional",
    detection_date: new Date("2023-06-01"),
    severity: "Medium",
    quantity_affected: 30,
    root_cause: "Component failure",
    status: "Open",
    resolution_date: null
  },
  {
    defect_id: "D105",
    product_name: "ProductE",
    batch_number: "B005",
    defect_type: "Safety",
    detection_date: new Date("2025-04-01"),
    severity: "High",
    quantity_affected: 70,
    root_cause: "Overheating",
    status: "Open",
    resolution_date: null
  }
]);


// Find defects where severity = "High" AND status = "Open"
db.defects.find({
  severity: "High",
  status: "Open"
});


// Update status to "Resolved" and set resolution_date = today where root_cause exists
db.defects.updateMany(
  { root_cause: { $ne: null } },
  {
    $set: {
      status: "Resolved",
      resolution_date: new Date()
    }
  }
);


// Delete defects where detection_date < 2022-01-01 AND status = "Resolved"
db.defects.deleteMany({
  detection_date: { $lt: new Date("2022-01-01") },
  status: "Resolved"
});


// Aggregation: total quantity_affected per defect_type (descending)
db.defects.aggregate([
  {
    $group: {
      _id: "$defect_type",
      total_quantity: { $sum: "$quantity_affected" }
    }
  },
  {
    $sort: { total_quantity: -1 }
  }
]);