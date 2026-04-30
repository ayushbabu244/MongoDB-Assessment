// Problem 21: E-Commerce Wishlist System

// Insert 5 wishlist documents
db.wishlist.insertMany([
  {
    wishlist_id: "W101",
    customer_name: "Rahul",
    product_name: "Smartphone",
    product_category: "Electronics",
    price: 15000,
    added_date: new Date("2025-02-01"),
    notify_when_available: true
  },
  {
    wishlist_id: "W102",
    customer_name: "Priya",
    product_name: "Handbag",
    product_category: "Fashion",
    price: 1800,
    added_date: new Date("2023-12-15"),
    notify_when_available: true
  },
  {
    wishlist_id: "W103",
    customer_name: "Rahul",
    product_name: "Laptop",
    product_category: "Electronics",
    price: 50000,
    added_date: new Date("2025-01-10"),
    notify_when_available: false
  },
  {
    wishlist_id: "W104",
    customer_name: "Amit",
    product_name: "Shoes",
    product_category: "Fashion",
    price: 1200,
    added_date: new Date("2024-03-01"),
    notify_when_available: true
  },
  {
    wishlist_id: "W105",
    customer_name: "Priya",
    product_name: "Headphones",
    product_category: "Electronics",
    price: 2500,
    added_date: new Date("2025-04-01"),
    notify_when_available: true
  }
]);


// Find wishlist items where price < 2000 AND notify_when_available = true
db.wishlist.find({
  price: { $lt: 2000 },
  notify_when_available: true
});


// Apply 20% discount on Electronics category
db.wishlist.updateMany(
  { product_category: "Electronics" },
  { $mul: { price: 0.8 } }
);


// Delete wishlist items where added_date < 2024-01-01
db.wishlist.deleteMany({
  added_date: { $lt: new Date("2024-01-01") }
});


// Group by customer_name and count items
db.wishlist.aggregate([
  {
    $group: {
      _id: "$customer_name",
      total_items: { $sum: 1 }
    }
  }
]);