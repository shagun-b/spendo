const mongoose= require('mongoose')

const expenseSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    category:{
        type:String
    },
    amount:{
        type:Number
    },
    type:{
        type:String,
    },
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User"
    }
},{timestamps: true})
const Expense = mongoose.model("Expense",expenseSchema)
module.exports=Expense