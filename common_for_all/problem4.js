//Question 1: Create an expenses collection and insert one expense document.
db.expenses.insertOne({
  expense_id: 1,
  category: "Utilities",
  amount: 720,
  date: new Date("2025-02-03"),
  payment_method: "UPI",
  note: "Internet bill payment for home WiFi"
})

//Question 2: Insert at least 5 expense records using insertMany() with different categories.
db.expenses.insertMany([
  {
    expense_id: 2,
    category: "Food",
    amount: 540,
    date: new Date("2025-02-04"),
    payment_method: "Cash",
    note: "Breakfast and tea outside"
  },
  {
    expense_id: 3,
    category: "Education",
    amount: 1500,
    date: new Date("2025-02-05"),
    payment_method: "Card",
    note: "Online course subscription"
  },
  {
    expense_id: 4,
    category: "Transport",
    amount: 300,
    date: new Date("2025-02-06"),
    payment_method: "UPI",
    note: "Metro and bus travel"
  },
  {
    expense_id: 5,
    category: "Shopping",
    amount: 980,
    date: new Date("2025-02-07"),
    payment_method: "Cash",
    note: "Clothes from local store"
  },
  {
    expense_id: 6,
    category: "Bills",
    amount: 1300,
    date: new Date("2025-02-08"),
    payment_method: "UPI",
    note: "Electricity bill payment"
  }
])

//Question 3: Retrieve all expenses with amount greater than ₹500 using find().
db.expenses.find({ amount: { $gt: 500 } })

//Question 4: Display only category, amount, and date using projection.
db.expenses.find(
  { amount: { $gt: 500 } },
  { category: 1, amount: 1, date: 1, _id: 0 }
)

//Question 5: Delete an expense based on expense_id.
db.expenses.deleteOne({ expense_id: 3 })