// 1. Create a videos collection and insert sample documents
db.videos.insertMany([
  {
    video_id: 1,
    videoName: "MongoDB Basics",
    category: "Education",
    views: 5000,
    duration: 12,
    creator: "Code Academy"
  },
  {
    video_id: 2,
    videoName: "Travel Vlog India",
    category: "Travel",
    views: 20000,
    duration: 25,
    creator: "Wanderer"
  },
  {
    video_id: 3,
    videoName: "Music Hits 2025",
    category: "Music",
    views: 500000,
    duration: 60,
    creator: "Music World"
  },
  {
    video_id: 4,
    videoName: "Fitness Workout",
    category: "Health",
    views: 15000,
    duration: 30,
    creator: "FitLife"
  }
]);

// 2. Create an index on videoName
db.videos.createIndex({ videoName: 1 });

// 3. Create a compound index on category and views
db.videos.createIndex({ category: 1, views: -1 });

// 4. Use explain() to analyze a query filtering videos by category
db.videos.find({ category: "Music" }).explain("executionStats");