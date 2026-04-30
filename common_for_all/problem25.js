// Problem 25: Banking Loan Application System

// Insert 5 loan documents
db.loans.insertMany([
  {
    loan_id: "L101",
    applicant_name: "Rahul",
    loan_type: "Home",
    loan_amount: 5000000,
    interest_rate: 7.5,
    tenure_months: 240,
    application_date: new Date("2025-01-01"),
    approval_status: "Pending",
    credit_score: 780
  },
  {
    loan_id: "L102",
    applicant_name: "Priya",
    loan_type: "Car",
    loan_amount: 800000,
    interest_rate: 9.0,
    tenure_months: 60,
    application_date: new Date("2022-12-01"),
    approval_status: "Rejected",
    credit_score: 650
  },
  {
    loan_id: "L103",
    applicant_name: "Amit",
    loan_type: "Personal",
    loan_amount: 300000,
    interest_rate: 12.0,
    tenure_months: 36,
    application_date: new Date("2025-03-10"),
    approval_status: "Pending",
    credit_score: 720
  },
  {
    loan_id: "L104",
    applicant_name: "Sneha",
    loan_type: "Home",
    loan_amount: 4000000,
    interest_rate: 7.0,
    tenure_months: 180,
    application_date: new Date("2024-06-01"),
    approval_status: "Approved",
    credit_score: 800
  },
  {
    loan_id: "L105",
    applicant_name: "Vikas",
    loan_type: "Car",
    loan_amount: 1000000,
    interest_rate: 8.5,
    tenure_months: 72,
    application_date: new Date("2023-05-01"),
    approval_status: "Pending",
    credit_score: 760
  }
]);


// Find loans where approval_status = "Pending" AND credit_score > 700
db.loans.find({
  approval_status: "Pending",
  credit_score: { $gt: 700 }
});


// Update approval_status to "Approved" where credit_score > 750
db.loans.updateMany(
  { credit_score: { $gt: 750 } },
  { $set: { approval_status: "Approved" } }
);


// Delete loans where application_date < 2023-01-01 AND approval_status = "Rejected"
db.loans.deleteMany({
  application_date: { $lt: new Date("2023-01-01") },
  approval_status: "Rejected"
});


// Aggregation: average loan_amount per loan_type for approved loans
db.loans.aggregate([
  {
    $match: { approval_status: "Approved" }
  },
  {
    $group: {
      _id: "$loan_type",
      avg_loan_amount: { $avg: "$loan_amount" }
    }
  }
]);