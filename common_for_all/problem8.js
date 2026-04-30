// Problem 8: Gift Card System

// Insert one gift card document (collection will be created automatically)
db.giftcards.insertOne({
  card_id: "GC101",
  recipient_name: "Rahul",
  sender_name: "Anita",
  amount: 2000,
  purchase_date: new Date("2026-01-10"),
  expiry_date: new Date("2026-12-31"),
  is_used: false
});


// Insert multiple gift card records
db.giftcards.insertMany([
  {
    card_id: "GC102",
    recipient_name: "Priya",
    sender_name: "Karan",
    amount: 1500,
    purchase_date: new Date("2026-02-01"),
    expiry_date: new Date("2026-11-30"),
    is_used: true
  },
  {
    card_id: "GC103",
    recipient_name: "Amit",
    sender_name: "Neha",
    amount: 3000,
    purchase_date: new Date("2026-03-15"),
    expiry_date: new Date("2026-10-15"),
    is_used: false
  },
  {
    card_id: "GC104",
    recipient_name: "Sneha",
    sender_name: "Rohit",
    amount: 2500,
    purchase_date: new Date("2026-01-20"),
    expiry_date: new Date("2026-09-20"),
    is_used: false
  },
  {
    card_id: "GC105",
    recipient_name: "Vikas",
    sender_name: "Pooja",
    amount: 1000,
    purchase_date: new Date("2026-04-01"),
    expiry_date: new Date("2026-08-01"),
    is_used: true
  },
  {
    card_id: "GC106",
    recipient_name: "Meena",
    sender_name: "Arjun",
    amount: 1800,
    purchase_date: new Date("2026-02-25"),
    expiry_date: new Date("2026-12-01"),
    is_used: false
  }
]);


// Retrieve all unused cards with expiry_date after today
db.giftcards.find({
  is_used: false,
  expiry_date: { $gt: new Date() }
});


// Projection: show only recipient_name, amount, expiry_date
db.giftcards.find(
  {
    is_used: false,
    expiry_date: { $gt: new Date() }
  },
  {
    recipient_name: 1,
    amount: 1,
    expiry_date: 1,
    _id: 0
  }
);


// Delete a gift card based on card_id
db.giftcards.deleteOne({ card_id: "GC102" });