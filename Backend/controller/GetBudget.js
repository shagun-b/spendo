const budgetModel=require("../models/Budget")

const getBudget=async(req,res)=>{
    try {
        const userId=req.user.id
        console.log("userId from req.params:",userId);
        const budget = await budgetModel.find({ userId: userId });
      //   console.log(expense)
        res.status(200).json({ budget });
  } catch (err) {
        res.status(500).json({ message: "Error fetching budget"});
        console.log(err)
  }
}
module.exports={getBudget}