// 1. Create a stocks collection and insert sample documents
db.stocks.insertMany([
  {
    company: "TCS",
    sector: "IT",
    price: 3500,
    volume: 120000
  },
  {
    company: "Infosys",
    sector: "IT",
    price: 1500,
    volume: 90000
  },
  {
    company: "HDFC Bank",
    sector: "Banking",
    price: 1600,
    volume: 110000
  },
  {
    company: "Reliance",
    sector: "Energy",
    price: 2500,
    volume: 200000
  },
  {
    company: "Wipro",
    sector: "IT",
    price: 800,
    volume: 70000
  }
]);

// 2. Calculate total trading volume
db.stocks.aggregate([
  {
    $group: {
      _id: null,
      totalVolume: { $sum: "$volume" }
    }
  }
]);

// 3. Find average price per sector
db.stocks.aggregate([
  {
    $group: {
      _id: "$sector",
      avgPrice: { $avg: "$price" }
    }
  }
]);

// 4. Group data by sector and count companies
db.stocks.aggregate([
  {
    $group: {
      _id: "$sector",
      companyCount: { $sum: 1 }
    }
  }
]);

// 5. Filter price > 1000, group, then show top 3 highest priced companies
db.stocks.aggregate([
  {
    $match: {
      price: { $gt: 1000 }
    }
  },
  {
    $sort: {
      price: -1
    }
  },
  {
    $limit: 3
  },
  {
    $project: {
      _id: 0,
      company: 1,
      price: 1,
      sector: 1
    }
  }
]);