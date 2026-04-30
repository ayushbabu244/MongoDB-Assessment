// Problem 20: Hospital Bed Availability System

// Insert 5 bed documents
db.beds.insertMany([
  {
    bed_id: "B101",
    ward_name: "ICU",
    bed_type: "ICU",
    is_occupied: false,
    patient_name: null,
    admission_date: null,
    expected_discharge_date: null
  },
  {
    bed_id: "B102",
    ward_name: "General",
    bed_type: "General",
    is_occupied: true,
    patient_name: "Rahul",
    admission_date: new Date("2026-04-20"),
    expected_discharge_date: new Date("2026-05-01")
  },
  {
    bed_id: "B103",
    ward_name: "ICU",
    bed_type: "ICU",
    is_occupied: false,
    patient_name: null,
    admission_date: null,
    expected_discharge_date: null
  },
  {
    bed_id: "B104",
    ward_name: "Private",
    bed_type: "Private",
    is_occupied: true,
    patient_name: "Priya",
    admission_date: new Date("2026-04-10"),
    expected_discharge_date: new Date("2026-04-25")
  },
  {
    bed_id: "B105",
    ward_name: "ICU",
    bed_type: "ICU",
    is_occupied: true,
    patient_name: "Amit",
    admission_date: new Date(), // today
    expected_discharge_date: new Date("2026-05-10")
  }
]);


// Find beds where is_occupied = false AND ward_name = "ICU"
db.beds.find({
  is_occupied: false,
  ward_name: "ICU"
});


// Update beds where admission_date is today → set occupied + patient_name
db.beds.updateMany(
  {
    admission_date: {
      $gte: new Date(new Date().setHours(0, 0, 0, 0)),
      $lt: new Date(new Date().setHours(23, 59, 59, 999))
    }
  },
  {
    $set: {
      is_occupied: true,
      patient_name: "New Patient"
    }
  }
);


// Delete beds where expected_discharge_date < today AND is_occupied = true
db.beds.deleteMany({
  is_occupied: true,
  expected_discharge_date: { $lt: new Date() }
});


// Find all beds sorted by bed_type
// Show only ward_name, bed_type, is_occupied
db.beds.find(
  {},
  { ward_name: 1, bed_type: 1, is_occupied: 1, _id: 0 }
).sort({ bed_type: 1 });