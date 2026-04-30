// Problem 24: Music Playlist Manager

// Insert 5 playlist documents
db.playlists.insertMany([
  {
    playlist_id: "PL101",
    user_name: "Rahul",
    playlist_name: "Workout Mix",
    songs: [
      { title: "Song1", artist: "ArtistA" },
      { title: "Song2", artist: "ArtistB" }
    ],
    created_date: new Date("2025-01-01"),
    total_duration_minutes: 60,
    is_public: true,
    play_count: 150
  },
  {
    playlist_id: "PL102",
    user_name: "Priya",
    playlist_name: "Chill Vibes",
    songs: [
      { title: "Song3", artist: "ArtistC" },
      { title: "Song4", artist: "ArtistD" }
    ],
    created_date: new Date("2022-12-01"),
    total_duration_minutes: 45,
    is_public: false,
    play_count: 80
  },
  {
    playlist_id: "PL103",
    user_name: "Amit",
    playlist_name: "Party Hits",
    songs: [
      { title: "Song5", artist: "ArtistE" },
      { title: "Song6", artist: "ArtistF" }
    ],
    created_date: new Date("2025-03-10"),
    total_duration_minutes: 70,
    is_public: true,
    play_count: 200
  },
  {
    playlist_id: "PL104",
    user_name: "Sneha",
    playlist_name: "Relax",
    songs: [
      { title: "Song7", artist: "ArtistG" }
    ],
    created_date: new Date("2024-05-01"),
    total_duration_minutes: 30,
    is_public: true,
    play_count: 50
  },
  {
    playlist_id: "PL105",
    user_name: "Rahul",
    playlist_name: "Old Classics",
    songs: [
      { title: "Song8", artist: "ArtistH" },
      { title: "Song9", artist: "ArtistI" }
    ],
    created_date: new Date("2022-01-01"),
    total_duration_minutes: 90,
    is_public: false,
    play_count: 120
  }
]);


// Find playlists where is_public = true AND play_count > 100
db.playlists.find({
  is_public: true,
  play_count: { $gt: 100 }
});


// Increment play_count by 1 for a specific playlist_id
db.playlists.updateOne(
  { playlist_id: "PL101" },
  { $inc: { play_count: 1 } }
);


// Delete playlists where created_date < 2023-01-01 AND is_public = false
db.playlists.deleteMany({
  created_date: { $lt: new Date("2023-01-01") },
  is_public: false
});


// Aggregation: average total_duration_minutes per user
db.playlists.aggregate([
  {
    $group: {
      _id: "$user_name",
      avg_duration: { $avg: "$total_duration_minutes" }
    }
  }
]);