const Expense = require("../models/Expense");

const getIncomeExpenseChartData = async (req, res) => {
  try {
     const chartData = await Expense.aggregate([
      {
    $project: {
      createdAt: 1,
      type: 1,
      amount: 1,
      category: 1,
      dateOnly: {
        $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } // 🔑 Day-wise bucket
      }
    }
  },
  {
    $group: {
       _id: { date: "$dateOnly", type: "$type", category: "$category" },
      totalAmount: { $sum: "$amount" },
      date: { $first: "$dateOnly" },
      category: { $first: "$category" }
    }
  },
  { $sort: { date: 1 } }
]);
     const dailyCategoryBreakdown = chartData
            .filter(item => item._id.type === "expense")
            .map(item => ({
                date: new Date(item.date).toLocaleDateString("en-US", { day: "numeric", month: "short" }),
                amount: item.totalAmount,
                category: item.category,
            }));

    const income = chartData
  .filter(item => item._id.type === "income")
  .map(item => ({
    date: new Date(item.date).toLocaleDateString("en-US", { day: "numeric", month: "short" }),
    amount: item.totalAmount
  }));

const expense = chartData
  .filter(item => item._id.type === "expense")
  .map(item => ({
    date: new Date(item.date).toLocaleDateString("en-US", { day: "numeric", month: "short" }),
    amount: item.totalAmount,
    category: item.category,
    
  }));

    res.json({ income, expense,dailyCategoryBreakdown });
  } 
  catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = { getIncomeExpenseChartData };
