// Problem 15: Book Reading Challenge Tracker

// Insert 5 reading records
db.reading.insertMany([
  {
    record_id: "R101",
    member_name: "Rahul",
    book_title: "The Alchemist",
    genre: "Fiction",
    pages_read: 150,
    total_pages: 200,
    start_date: new Date("2024-01-01"),
    completion_date: new Date("2024-01-10"),
    is_completed: true
  },
  {
    record_id: "R102",
    member_name: "Priya",
    book_title: "Atomic Habits",
    genre: "Self-Help",
    pages_read: 120,
    total_pages: 300,
    start_date: new Date("2024-02-01"),
    completion_date: null,
    is_completed: false
  },
  {
    record_id: "R103",
    member_name: "Amit",
    book_title: "Harry Potter",
    genre: "Fiction",
    pages_read: 350,
    total_pages: 350,
    start_date: new Date("2022-05-01"),
    completion_date: new Date("2022-06-01"),
    is_completed: true
  },
  {
    record_id: "R104",
    member_name: "Sneha",
    book_title: "Sapiens",
    genre: "History",
    pages_read: 90,
    total_pages: 400,
    start_date: new Date("2022-12-01"),
    completion_date: null,
    is_completed: false
  },
  {
    record_id: "R105",
    member_name: "Vikas",
    book_title: "The Hobbit",
    genre: "Fiction",
    pages_read: 200,
    total_pages: 310,
    start_date: new Date("2024-03-01"),
    completion_date: null,
    is_completed: false
  }
]);


// Find records where is_completed = false AND pages_read > 100
db.reading.find({
  is_completed: false,
  pages_read: { $gt: 100 }
});


// Update is_completed to true where completion_date is not null
db.reading.updateMany(
  { completion_date: { $ne: null } },
  { $set: { is_completed: true } }
);


// Delete records where start_date < 2023-01-01 AND is_completed = false
db.reading.deleteMany({
  start_date: { $lt: new Date("2023-01-01") },
  is_completed: false
});


// Find records where genre = "Fiction" AND is_completed = true
db.reading.find({
  genre: "Fiction",
  is_completed: true
});