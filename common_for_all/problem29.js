// Problem 29: Social Media Follower Analytics

// Insert 5 follower documents
db.followers.insertMany([
  {
    follower_id: "F101",
    follower_name: "Rahul",
    followed_since: new Date("2023-01-01"),
    engagement_score: 90,
    is_active: true,
    location: "Bangalore",
    interests: ["Fitness", "Travel"],
    last_interaction_date: new Date("2026-01-01")
  },
  {
    follower_id: "F102",
    follower_name: "Priya",
    followed_since: new Date("2021-05-01"),
    engagement_score: 15,
    is_active: true,
    location: "Mumbai",
    interests: ["Food", "Travel"],
    last_interaction_date: new Date("2024-01-01")
  },
  {
    follower_id: "F103",
    follower_name: "Amit",
    followed_since: new Date("2022-03-01"),
    engagement_score: 85,
    is_active: true,
    location: "Delhi",
    interests: ["Tech", "Gaming"],
    last_interaction_date: new Date("2026-02-01")
  },
  {
    follower_id: "F104",
    follower_name: "Sneha",
    followed_since: new Date("2020-01-01"),
    engagement_score: 10,
    is_active: false,
    location: "Hyderabad",
    interests: ["Fashion", "Travel"],
    last_interaction_date: new Date("2023-01-01")
  },
  {
    follower_id: "F105",
    follower_name: "Vikas",
    followed_since: new Date("2024-01-01"),
    engagement_score: 75,
    is_active: true,
    location: "Chennai",
    interests: ["Fitness", "Tech"],
    last_interaction_date: new Date("2025-02-01")
  }
]);


// Find followers where engagement_score > 80 AND is_active = true
db.followers.find({
  engagement_score: { $gt: 80 },
  is_active: true
});


// Update is_active = false where last_interaction_date < 2025-01-01
db.followers.updateMany(
  { last_interaction_date: { $lt: new Date("2025-01-01") } },
  { $set: { is_active: false } }
);


// Delete followers where followed_since < 2022-01-01 AND engagement_score < 20
db.followers.deleteMany({
  followed_since: { $lt: new Date("2022-01-01") },
  engagement_score: { $lt: 20 }
});


// Aggregation: find most common interest
db.followers.aggregate([
  { $unwind: "$interests" },
  {
    $group: {
      _id: "$interests",
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } },
  { $limit: 1 }
]);