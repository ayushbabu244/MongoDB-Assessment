// Problem 23: Warehouse Inventory System

// Insert 5 product documents
db.products.insertMany([
  {
    product_id: "PR101",
    product_name: "Laptop",
    category: "Electronics",
    quantity_in_stock: 50,
    reorder_level: 30,
    supplier_name: "ABC Corp",
    last_restock_date: new Date("2025-02-01"),
    storage_location: "A1"
  },
  {
    product_id: "PR102",
    product_name: "Office Chair",
    category: "Furniture",
    quantity_in_stock: 20,
    reorder_level: 25,
    supplier_name: "XYZ Ltd",
    last_restock_date: new Date("2021-12-15"),
    storage_location: "B2"
  },
  {
    product_id: "PR103",
    product_name: "Mobile Phone",
    category: "Electronics",
    quantity_in_stock: 10,
    reorder_level: 20,
    supplier_name: "ABC Corp",
    last_restock_date: new Date("2024-03-10"),
    storage_location: "A2"
  },
  {
    product_id: "PR104",
    product_name: "Desk",
    category: "Furniture",
    quantity_in_stock: 0,
    reorder_level: 10,
    supplier_name: "HomeNeeds",
    last_restock_date: new Date("2021-10-01"),
    storage_location: "C1"
  },
  {
    product_id: "PR105",
    product_name: "Printer",
    category: "Electronics",
    quantity_in_stock: 5,
    reorder_level: 15,
    supplier_name: "ABC Corp",
    last_restock_date: new Date("2023-05-01"),
    storage_location: "A3"
  }
]);


// Find products where quantity_in_stock < reorder_level
db.products.find({
  $expr: { $lt: ["$quantity_in_stock", "$reorder_level"] }
});


// Update quantity_in_stock +100 for supplier "ABC Corp"
db.products.updateMany(
  { supplier_name: "ABC Corp" },
  { $inc: { quantity_in_stock: 100 } }
);


// Delete products where last_restock_date < 2022-01-01 AND quantity_in_stock = 0
db.products.deleteMany({
  last_restock_date: { $lt: new Date("2022-01-01") },
  quantity_in_stock: 0
});


// Create index on category and quantity_in_stock
db.products.createIndex({ category: 1, quantity_in_stock: 1 });