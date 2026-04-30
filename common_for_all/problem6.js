// Problem 6: Student Hostel Room Allotment (Ayush version)

// 1. Insert one student
db.hostel.insertOne({
  student_id: "AY101",
  name: "Ayush",
  room_number: 110,
  block_name: "A",
  bed_number: 2,
  check_in_date: "2026-02-01"
});

// 2. Insert 5 students with different room numbers
db.hostel.insertMany([
  { student_id: "AY102", name: "Karan", room_number: 111, block_name: "B", bed_number: 1, check_in_date: "2026-02-02" },
  { student_id: "AY103", name: "Sneha", room_number: 210, block_name: "A", bed_number: 2, check_in_date: "2026-02-03" },
  { student_id: "AY104", name: "Rohit", room_number: 305, block_name: "C", bed_number: 1, check_in_date: "2026-02-04" },
  { student_id: "AY105", name: "Pooja", room_number: 410, block_name: "D", bed_number: 2, check_in_date: "2026-02-05" },
  { student_id: "AY106", name: "Vikram", room_number: 115, block_name: "A", bed_number: 1, check_in_date: "2026-02-06" }
]);

// 3. Retrieve all students from block "A"
db.hostel.find({ block_name: "A" });

// 4. Projection
db.hostel.find({}, { name: 1, room_number: 1, block_name: 1, _id: 0 });

// 5. Delete a student
db.hostel.deleteOne({ student_id: "AY106" });