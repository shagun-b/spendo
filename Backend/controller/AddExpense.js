const expenseModel= require("../models/Expense")

const addExpense=async(req,res)=>{
    try{
        const {title,category,amount,type}= req.body
        const userId = req.user.id;
        const newExpense = new expenseModel({ title,category,amount,type,userId }); // Create new document
        await newExpense.save();                // Save to MongoDB

        res.status(201).json({ 
            message: "expense saved successfully",
            task:newExpense 
        });
        
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
module.exports={addExpense}