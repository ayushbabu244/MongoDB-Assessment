// 1. Create a tasks collection and insert one task
db.tasks.insertOne({
  task_id: "T001",
  title: "Complete SQL Assignment",
  description: "Finish all 25 queries and submit report",
  due_date: "2026-05-02",
  priority: "High",
  is_completed: false
});

// 2. Insert 5 tasks with different priorities
db.tasks.insertMany([
  { task_id: "T002", title: "Buy stationery", description: "Pens, notebook, markers", due_date: "2026-04-28", priority: "Medium", is_completed: false },
  { task_id: "T003", title: "Watch DBMS lecture", description: "Unit 3 revision", due_date: "2026-04-30", priority: "Low", is_completed: true },
  { task_id: "T004", title: "Pay internet bill", description: "Monthly recharge", due_date: "2026-05-01", priority: "High", is_completed: false },
  { task_id: "T005", title: "Call friend", description: "Plan weekend meet", due_date: "2026-04-27", priority: "Medium", is_completed: true },
  { task_id: "T006", title: "Morning run", description: "5 km jogging", due_date: "2026-04-29", priority: "Low", is_completed: false }
]);

// 3. Retrieve all tasks where is_completed is false
db.tasks.find({ is_completed: false });

// 4. Display only title and due_date
db.tasks.find({}, { title: 1, due_date: 1, _id: 0 });

// 5. Delete a task based on task_id
db.tasks.deleteOne({ task_id: "T003" });