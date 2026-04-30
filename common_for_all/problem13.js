// Problem 13: Online Polling System

// Insert 5 poll documents
db.polls.insertMany([
  {
    poll_id: "POLL101",
    question: "Favorite programming language?",
    options: ["Java", "Python", "JavaScript", "C++"],
    votes: [10, 25, 30, 5],
    created_date: new Date("2024-01-01"),
    end_date: new Date("2026-12-31"),
    is_active: true
  },
  {
    poll_id: "POLL102",
    question: "Best cloud provider?",
    options: ["AWS", "Azure", "GCP"],
    votes: [40, 30, 20],
    created_date: new Date("2024-03-01"),
    end_date: new Date("2026-06-01"),
    is_active: true
  },
  {
    poll_id: "POLL103",
    question: "Favorite database?",
    options: ["MySQL", "MongoDB", "PostgreSQL", "Oracle", "SQLite"],
    votes: [20, 35, 25, 10, 5],
    created_date: new Date("2022-05-01"),
    end_date: new Date("2023-01-01"),
    is_active: false
  },
  {
    poll_id: "POLL104",
    question: "Preferred OS?",
    options: ["Windows", "Linux"],
    votes: [50, 45],
    created_date: new Date("2024-02-01"),
    end_date: new Date("2025-05-01"),
    is_active: true
  },
  {
    poll_id: "POLL105",
    question: "Best DevOps tool?",
    options: ["Docker", "Kubernetes", "Jenkins", "Ansible"],
    votes: [30, 20, 25, 15],
    created_date: new Date("2022-01-01"),
    end_date: new Date("2023-06-01"),
    is_active: false
  }
]);


// Find all active polls with end_date after today
db.polls.find({
  is_active: true,
  end_date: { $gt: new Date() }
});


// Update is_active to false where end_date is before today
db.polls.updateMany(
  { end_date: { $lt: new Date() } },
  { $set: { is_active: false } }
);


// Delete polls where created_date < 2023-01-01 AND is_active is false
db.polls.deleteMany({
  created_date: { $lt: new Date("2023-01-01") },
  is_active: false
});


// Find polls where options array length > 3
db.polls.find({
  $expr: { $gt: [{ $size: "$options" }, 3] }
});