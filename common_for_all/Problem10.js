// Problem 10: Fitness Workout Logger

// Insert one workout document (collection created automatically)
db.workouts.insertOne({
  workout_id: "W101",
  exercise_name: "Running",
  duration_minutes: 30,
  calories_burned: 300,
  date: new Date("2026-04-01"),
  intensity: "High"
});


// Insert multiple workout records
db.workouts.insertMany([
  {
    workout_id: "W102",
    exercise_name: "Cycling",
    duration_minutes: 45,
    calories_burned: 400,
    date: new Date("2026-04-02"),
    intensity: "Medium"
  },
  {
    workout_id: "W103",
    exercise_name: "Swimming",
    duration_minutes: 60,
    calories_burned: 500,
    date: new Date("2026-04-03"),
    intensity: "High"
  },
  {
    workout_id: "W104",
    exercise_name: "Yoga",
    duration_minutes: 40,
    calories_burned: 200,
    date: new Date("2026-04-04"),
    intensity: "Low"
  },
  {
    workout_id: "W105",
    exercise_name: "Weight Training",
    duration_minutes: 50,
    calories_burned: 450,
    date: new Date("2026-04-05"),
    intensity: "High"
  },
  {
    workout_id: "W106",
    exercise_name: "Walking",
    duration_minutes: 30,
    calories_burned: 150,
    date: new Date("2026-04-06"),
    intensity: "Low"
  }
]);


// Retrieve all workouts with intensity "High"
db.workouts.find({ intensity: "High" });


// Projection: show only exercise_name, duration_minutes, calories_burned
db.workouts.find(
  { intensity: "High" },
  { exercise_name: 1, duration_minutes: 1, calories_burned: 1, _id: 0 }
);


// Delete a workout based on workout_id
db.workouts.deleteOne({ workout_id: "W102" });