const mongoose= require('mongoose')

const budgetSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number
    },
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User"
    }
},{timestamps: true})
const Budget = mongoose.model("Budget",budgetSchema)
module.exports=Budget