// Problem 11: Subscription Management System

// Insert 5 subscription documents
db.subscriptions.insertMany([
  {
    sub_id: "S101",
    user_name: "Rahul",
    plan_type: "Basic",
    monthly_fee: 500,
    start_date: new Date("2024-01-01"),
    renewal_date: new Date("2024-12-31"),
    is_active: true
  },
  {
    sub_id: "S102",
    user_name: "Priya",
    plan_type: "Premium",
    monthly_fee: 1000,
    start_date: new Date("2024-02-01"),
    renewal_date: new Date("2025-02-01"),
    is_active: true
  },
  {
    sub_id: "S103",
    user_name: "Amit",
    plan_type: "Standard",
    monthly_fee: 700,
    start_date: new Date("2023-05-01"),
    renewal_date: new Date("2024-05-01"),
    is_active: false
  },
  {
    sub_id: "S104",
    user_name: "Sneha",
    plan_type: "Basic",
    monthly_fee: 500,
    start_date: new Date("2023-03-01"),
    renewal_date: new Date("2024-03-01"),
    is_active: true
  },
  {
    sub_id: "S105",
    user_name: "Vikas",
    plan_type: "Premium",
    monthly_fee: 1200,
    start_date: new Date("2024-06-01"),
    renewal_date: new Date("2025-06-01"),
    is_active: true
  }
]);


// Find active Premium subscriptions
db.subscriptions.find({
  is_active: true,
  plan_type: "Premium"
});


// Update Basic plan monthly_fee by +100
db.subscriptions.updateMany(
  { plan_type: "Basic" },
  { $inc: { monthly_fee: 100 } }
);


// Delete inactive subscriptions before 2025-01-01
db.subscriptions.deleteMany({
  is_active: false,
  renewal_date: { $lt: new Date("2025-01-01") }
});


// Find all subscriptions sorted by monthly_fee (descending)
// Show only user_name, plan_type, monthly_fee
db.subscriptions.find(
  {},
  { user_name: 1, plan_type: 1, monthly_fee: 1, _id: 0 }
).sort({ monthly_fee: -1 });