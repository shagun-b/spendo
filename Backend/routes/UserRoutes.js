const express=require("express")
const router=express.Router()

const{loginUser}= require("../controller/UserController")
const{resigterUser}= require("../controller/UserController")
const {addExpense}=require("../controller/AddExpense")
const{authUser}=require("../middelware/Auth")
const { getExpense } = require("../controller/GetExpense")
const { getIncomeExpenseChartData } = require("../controller/GetLine")
const { addBudget } = require("../controller/AddBudget")
const { getBudget } = require("../controller/GetBudget")
const { deleteExpense } = require("../controller/DeleteExpense")


router.post('/login',loginUser)
router.post('/resigter',resigterUser)
router.post('/expense',authUser,addExpense)
router.get('/getexpense',authUser,getExpense)
router.get('/getchart',authUser,getIncomeExpenseChartData)
router.post('/addbudget',authUser,addBudget)
router.get('/getbudget',authUser,getBudget)
router.delete('/deleteexpense/:id',deleteExpense)
module.exports=router;