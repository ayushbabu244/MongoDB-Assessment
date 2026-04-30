// 1. Create an events collection and insert one event document
db.events.insertOne({
  event_id: 1,
  eventName: "Tech Fest 2025",
  organizer: "ABC University",
  category: "Technology",
  date: new Date("2025-06-10"),
  location: "Bangalore"
});

// 2. Insert multiple event records using insertMany()
db.events.insertMany([
  {
    event_id: 2,
    eventName: "Music Night",
    organizer: "XYZ Events",
    category: "Music",
    date: new Date("2025-05-15"),
    location: "Mumbai"
  },
  {
    event_id: 3,
    eventName: "Dance Show",
    organizer: "Dance Club",
    category: "Entertainment",
    date: new Date("2025-05-20"),
    location: "Delhi"
  },
  {
    event_id: 4,
    eventName: "Rock Concert",
    organizer: "Live Nation",
    category: "Music",
    date: new Date("2025-05-25"),
    location: "Chennai"
  },
  {
    event_id: 5,
    eventName: "Startup Meetup",
    organizer: "Startup Hub",
    category: "Business",
    date: new Date("2025-06-01"),
    location: "Hyderabad"
  },
  {
    event_id: 6,
    eventName: "Classical Night",
    organizer: "Cultural Society",
    category: "Music",
    date: new Date("2025-05-10"),
    location: "Kolkata"
  }
]);

// 3. Retrieve all events
db.events.find();

// 4. Display only eventName and location using projection
db.events.find(
  {},
  { eventName: 1, location: 1, _id: 0 }
);

// 5. Find Music events, sort by date ascending, limit to 5
db.events.find({ category: "Music" })
  .sort({ date: 1 })
  .limit(5);