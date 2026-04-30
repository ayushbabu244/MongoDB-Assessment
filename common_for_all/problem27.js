// Problem 27: Hotel Guest Feedback System

// Insert 5 feedback documents
db.feedback.insertMany([
  {
    feedback_id: "F101",
    guest_name: "Rahul",
    hotel_name: "Grand Palace",
    room_number: 101,
    stay_dates: ["2025-01-01", "2025-01-05"],
    cleanliness_rating: 5,
    service_rating: 4,
    overall_rating: 5,
    comments: "Excellent stay",
    feedback_date: new Date("2025-01-06"),
    would_recommend: true
  },
  {
    feedback_id: "F102",
    guest_name: "Priya",
    hotel_name: "Sea View",
    room_number: 202,
    stay_dates: ["2022-12-01", "2022-12-03"],
    cleanliness_rating: 2,
    service_rating: 2,
    overall_rating: 2,
    comments: "Not good",
    feedback_date: new Date("2022-12-05"),
    would_recommend: false
  },
  {
    feedback_id: "F103",
    guest_name: "Amit",
    hotel_name: "Grand Palace",
    room_number: 103,
    stay_dates: ["2025-03-01", "2025-03-04"],
    cleanliness_rating: 4,
    service_rating: 5,
    overall_rating: 4,
    comments: "Very good",
    feedback_date: new Date("2025-03-05"),
    would_recommend: true
  },
  {
    feedback_id: "F104",
    guest_name: "Sneha",
    hotel_name: "Hill Resort",
    room_number: 305,
    stay_dates: ["2023-02-10", "2023-02-15"],
    cleanliness_rating: 1,
    service_rating: 1,
    overall_rating: 1,
    comments: "Worst experience",
    feedback_date: new Date("2023-02-16"),
    would_recommend: false
  },
  {
    feedback_id: "F105",
    guest_name: "Vikas",
    hotel_name: "Sea View",
    room_number: 210,
    stay_dates: ["2025-04-01", "2025-04-03"],
    cleanliness_rating: 5,
    service_rating: 5,
    overall_rating: 5,
    comments: "Amazing service",
    feedback_date: new Date("2025-04-04"),
    would_recommend: true
  }
]);


// Find feedback where overall_rating < 3 AND would_recommend = false
db.feedback.find({
  overall_rating: { $lt: 3 },
  would_recommend: false
});


// Update would_recommend = true where overall_rating > 4
db.feedback.updateMany(
  { overall_rating: { $gt: 4 } },
  { $set: { would_recommend: true } }
);


// Delete feedback where feedback_date < 2023-01-01 AND overall_rating = 1
db.feedback.deleteMany({
  feedback_date: { $lt: new Date("2023-01-01") },
  overall_rating: 1
});


// Aggregation: average cleanliness_rating and service_rating per hotel_name
db.feedback.aggregate([
  {
    $group: {
      _id: "$hotel_name",
      avg_cleanliness: { $avg: "$cleanliness_rating" },
      avg_service: { $avg: "$service_rating" }
    }
  }
]);