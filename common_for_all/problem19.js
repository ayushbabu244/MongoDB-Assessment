// Problem 19: Online Course Review System

// Insert 5 review documents
db.reviews.insertMany([
  {
    review_id: "RV101",
    course_name: "MongoDB Basics",
    student_name: "Rahul",
    rating: 5,
    review_text: "Excellent course!",
    review_date: new Date("2025-02-01"),
    likes_count: 15,
    is_verified_purchase: false
  },
  {
    review_id: "RV102",
    course_name: "Python for Beginners",
    student_name: "Priya",
    rating: 4,
    review_text: "Very helpful",
    review_date: new Date("2025-01-15"),
    likes_count: 8,
    is_verified_purchase: true
  },
  {
    review_id: "RV103",
    course_name: "Advanced MongoDB",
    student_name: "Amit",
    rating: 5,
    review_text: "Great deep dive",
    review_date: new Date("2023-12-20"),
    likes_count: 20,
    is_verified_purchase: false
  },
  {
    review_id: "RV104",
    course_name: "Java Programming",
    student_name: "Sneha",
    rating: 1,
    review_text: "Not good",
    review_date: new Date("2023-05-01"),
    likes_count: 2,
    is_verified_purchase: false
  },
  {
    review_id: "RV105",
    course_name: "DevOps with AWS",
    student_name: "Vikas",
    rating: 5,
    review_text: "Very informative",
    review_date: new Date("2025-03-10"),
    likes_count: 25,
    is_verified_purchase: true
  }
]);


// Find reviews with rating > 4 AND likes_count > 10
db.reviews.find({
  rating: { $gt: 4 },
  likes_count: { $gt: 10 }
});


// Update is_verified_purchase = true where course_name contains "MongoDB"
db.reviews.updateMany(
  { course_name: { $regex: "MongoDB", $options: "i" } },
  { $set: { is_verified_purchase: true } }
);


// Delete reviews where review_date < 2024-01-01 AND rating = 1
db.reviews.deleteMany({
  review_date: { $lt: new Date("2024-01-01") },
  rating: 1
});


// Find all reviews sorted by rating (descending)
// Show only course_name, student_name, rating
db.reviews.find(
  {},
  { course_name: 1, student_name: 1, rating: 1, _id: 0 }
).sort({ rating: -1 });