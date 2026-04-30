// 1. Create contacts collection and insert your contact
db.contacts.insertOne({
  contact_id: "C001",
  first_name: "Ayush",
  last_name: "Babu",
  phone: "9XXXXXXXXX",   // put your real number
  email: "ayush_email@example.com",  // put your real email
  city: "Bangalore"
});

// 2. Insert 5 contact records (keep realistic Indian context)
db.contacts.insertMany([
  { contact_id: "C002", first_name: "Rahul", last_name: "Verma", phone: "9876543211", email: "rahul.verma@gmail.com", city: "Mumbai" },
  { contact_id: "C003", first_name: "Sneha", last_name: "Reddy", phone: "9876543212", email: "sneha.reddy@gmail.com", city: "Hyderabad" },
  { contact_id: "C004", first_name: "Arjun", last_name: "Nair", phone: "9876543213", email: "arjun.nair@gmail.com", city: "Kochi" },
  { contact_id: "C005", first_name: "Pooja", last_name: "Sharma", phone: "9876543214", email: "pooja.sharma@gmail.com", city: "Delhi" },
  { contact_id: "C006", first_name: "Rohit", last_name: "Patil", phone: "9876543215", email: "rohit.patil@gmail.com", city: "Pune" }
]);

// 3. Retrieve all contacts from Mumbai
db.contacts.find({ city: "Mumbai" });

// 4. Display only required fields
db.contacts.find({}, { first_name: 1, last_name: 1, phone: 1, _id: 0 });

// 5. Delete a contact based on contact_id
db.contacts.deleteOne({ contact_id: "C005" });