// Problem 16: Pharmacy Prescription Tracker

// Insert 5 prescription documents
db.prescriptions.insertMany([
  {
    prescription_id: "PR101",
    patient_name: "Rahul",
    doctor_name: "Dr. Sharma",
    medicine_name: "Paracetamol",
    dosage: "500mg",
    issue_date: new Date("2025-01-10"),
    expiry_date: new Date("2026-12-31"),
    status: "Active"
  },
  {
    prescription_id: "PR102",
    patient_name: "Priya",
    doctor_name: "Dr. Mehta",
    medicine_name: "Amoxicillin",
    dosage: "250mg",
    issue_date: new Date("2023-12-01"),
    expiry_date: new Date("2024-01-01"),
    status: "Fulfilled"
  },
  {
    prescription_id: "PR103",
    patient_name: "Amit",
    doctor_name: "Dr. Reddy",
    medicine_name: "Ibuprofen",
    dosage: "400mg",
    issue_date: new Date("2024-06-15"),
    expiry_date: new Date("2025-06-15"),
    status: "Active"
  },
  {
    prescription_id: "PR104",
    patient_name: "Sneha",
    doctor_name: "Dr. Gupta",
    medicine_name: "Cough Syrup",
    dosage: "10ml",
    issue_date: new Date("2023-05-01"),
    expiry_date: new Date("2023-12-01"),
    status: "Expired"
  },
  {
    prescription_id: "PR105",
    patient_name: "Vikas",
    doctor_name: "Dr. Khan",
    medicine_name: "Vitamin D",
    dosage: "1000 IU",
    issue_date: new Date("2024-03-20"),
    expiry_date: new Date("2026-03-20"),
    status: "Fulfilled"
  }
]);


// Find prescriptions with status "Active" AND expiry_date after today
db.prescriptions.find({
  status: "Active",
  expiry_date: { $gt: new Date() }
});


// Update status to "Expired" where expiry_date is before today
db.prescriptions.updateMany(
  { expiry_date: { $lt: new Date() } },
  { $set: { status: "Expired" } }
);


// Delete prescriptions where status = "Fulfilled" AND issue_date < 2024-01-01
db.prescriptions.deleteMany({
  status: "Fulfilled",
  issue_date: { $lt: new Date("2024-01-01") }
});


// Find all prescriptions sorted by issue_date (descending)
// Show only patient_name, medicine_name, status
db.prescriptions.find(
  {},
  { patient_name: 1, medicine_name: 1, status: 1, _id: 0 }
).sort({ issue_date: -1 });