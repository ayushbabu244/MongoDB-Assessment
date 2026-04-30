// Problem 12: Employee Attendance Tracker

// Insert 5 attendance records
db.attendance.insertMany([
  {
    record_id: "R101",
    emp_name: "Rahul",
    department: "IT",
    date: new Date("2024-02-01"),
    status: "Present",
    check_in_time: "09:00"
  },
  {
    record_id: "R102",
    emp_name: "Priya",
    department: "HR",
    date: new Date("2024-02-01"),
    status: "Leave",
    check_in_time: null
  },
  {
    record_id: "R103",
    emp_name: "Amit",
    department: "IT",
    date: new Date("2024-02-02"),
    status: "Absent",
    check_in_time: null
  },
  {
    record_id: "R104",
    emp_name: "Sneha",
    department: "Finance",
    date: new Date("2023-12-20"),
    status: "Leave",
    check_in_time: null
  },
  {
    record_id: "R105",
    emp_name: "Vikas",
    department: "IT",
    date: new Date("2024-02-03"),
    status: "Absent",
    check_in_time: null
  }
]);


// Find records where status = "Absent" AND department = "IT"
db.attendance.find({
  status: "Absent",
  department: "IT"
});


// Update status to "Present" where check_in_time is not null
db.attendance.updateMany(
  { check_in_time: { $ne: null } },
  { $set: { status: "Present" } }
);


// Delete records where date < 2024-01-01 AND status = "Leave"
db.attendance.deleteMany({
  date: { $lt: new Date("2024-01-01") },
  status: "Leave"
});


// Find all Present records sorted by date (ascending)
db.attendance.find({ status: "Present" }).sort({ date: 1 });