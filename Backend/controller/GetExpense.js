const expenseModel= require("../models/Expense")

const getExpense=async(req,res)=>{
    try {
        const userId=req.user.id
        console.log("userId from req.params:",userId);
        const expense = await expenseModel.find({ userId: userId });
      //   console.log(expense)
        res.status(200).json({ expense });
  } catch (err) {
        res.status(500).json({ message: "Error fetching tasks"});
        console.log(err)
  }
}
module.exports={getExpense}