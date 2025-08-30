const mongoose= require('mongoose')

const incomeSchema = new mongoose.Schema({
    name:{
        type:String
    },
    amount:{
        type:Number
    },
    userId:[{
            type:mongoose.Types.ObjectId,
            ref:"User"
    }]
})
const Income = mongoose.model("Income",incomeSchema)
module.exports=Income