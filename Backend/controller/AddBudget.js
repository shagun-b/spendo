const budgetModel=require("../models/Budget")

const addBudget=async(req,res)=>{
    try{
        const {title,amount}= req.body
        const userId = req.user.id;
        const newBudget = new budgetModel({ title,amount,userId }); // Create new document
        await newBudget.save();                // Save to MongoDB

        res.status(201).json({ 
            message: "budget saved successfully",
            budget:newBudget
        });
        
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
module.exports={addBudget}