const expenseModel= require("../models/Expense")


const deleteExpense=async(req,res)=>{
    try{
        const id=req.params.id
        console.log("Deleting task with id:", id); 
        await expenseModel.findByIdAndDelete(id)
    res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete task" });
    console.log(err)
  }
}
module.exports={deleteExpense}