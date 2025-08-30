import React, { useState,useEffect } from 'react'
import axios from 'axios';
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaArrowTrendDown } from "react-icons/fa6";
import { GrCurrency } from "react-icons/gr";

const Budget = ({expenses,onBudget}) => {
    console.log(expenses)
    const [budget, setBudget] = useState(null)
    const bamount=budget?budget[0].amount:0
    const income=expenses.filter(item => item.type === 'income');
    const totalIncome = income.reduce((accumulator, currentValue) => {return accumulator + currentValue.amount;}, 0);
    const expense = expenses.filter(item => item.type === 'expense');
    const totalExpenses = expense.reduce((accumulator, currentValue) => {return accumulator + currentValue.amount;}, 0);
    console.log(`The total amount for all expenses is:${totalExpenses}`);
    const percentage = budget ? Math.round((totalExpenses / budget[0].amount) * 100) : 0;

    let statusMessage = "";
    let statusColor = "";

        if (percentage < 50) {
            statusMessage = `🟢 You’re on track! You’ve used ${percentage}% of your budget.`;
            statusColor = "text-green-600";
        } else if (percentage < 80) {
            statusMessage = `🟡 Caution: You’ve used ${percentage}% of your budget.`;
            statusColor = "text-yellow-600";
        } else if (percentage <= 100) {
            statusMessage = `🔴 Budget almost exceeded! You’ve used ${percentage}% of your budget.`;
            statusColor = "text-red-600";
        } else {
            statusMessage = "❌ Budget exceeded!";
            statusColor = "text-red-800 font-bold";
        }

    useEffect(()=>{
              const fetchBudget = async () => {
                const token = localStorage.getItem("token");
                console.log(token)
                    try{
                      
                        const res = await axios.get(`http://localhost:8000/api/v1/user/getbudget`,
                            {headers: {
                            Authorization: `Bearer ${token}`
                            }}
                        );
                            
                            console.log(res.data.budget)
                            setBudget(res.data.budget);
                            
                        } 
                        catch (error) {
                            console.error("Error fetching budget:", error.message);
                        }
                    
                        };
    
                   fetchBudget();
            
      }, []);

    
    return (
    <div className='w-full'>
        <div className='flex flex-col w-10/12  min-h-128  mx-10 md:mx-28 mt-24 mb-12 '>
        <div className='flex justify-between mb-12 w-full'>

                <div className='flex flex-col items-center bg-white p-2 rounded-2xl w-1/4 me-4'>
                    <h5 className='flex font-poppins font-semibold text-[min(2.5vw,1.4rem)] leading-[130%] tracking-[-0.015em]'><GrCurrency className='text-blue-500 me-2 mt-0.5 lg:mt-1 size-6' />Total Budget</h5>
                    <p className=''>{bamount}</p>
                </div>
                <div className='flex flex-col items-center bg-white p-2 rounded-2xl w-1/4 mx-2'>
                    <h5 className='flex font-poppins font-semibold text-[min(2.5vw,1.4rem)] leading-[130%] tracking-[-0.015em]'><FaArrowTrendUp className='text-red-500 me-2 mt-0.5 lg:mt-1 size-6' />Total Expense</h5>
                    <p className=''>{totalExpenses}</p>
                </div>
                <div className='flex flex-col items-center bg-white p-2 rounded-2xl w-1/4 ms-4'>
                    <h5 className='flex font-poppins font-semibold text-[min(2.5vw,1.4rem)] leading-[130%] tracking-[-0.015em]'><FaArrowTrendDown className='text-green-500 me-2 mt-0.5 lg:mt-1 size-6' />Total Income</h5>
                    <p>{totalIncome}</p>
                </div>
            </div>
        <div className='bg-white/80 py-7 px-6 rounded-2xl'>
           <div className='flex justify-between '>
                <h3 className='text-4xl font-poppins font-bold mb-1 text-black px-2 rounded-xl py-1'>Budget</h3>
                <button className='text-md font-semibold  text-white bg-purple-800/60 rounded-xl mt-1 w-30 h-10 px-2 hover:bg-gray-100 hover:text-purple-800 cursor-pointer' onClick={onBudget}>+ Add Budget</button>
           </div>  
            
        <div className='bg-purple-800/60 text-white rounded-t-2xl p-2 mt-8'>
            <p className='font-semibold text-lg mb-3'>{budget?.[0]?.title}</p>
            <p className='text-md font-semibold'>{budget?`${budget[0].amount-totalExpenses} left of ${budget[0].amount}`:"No Budget Available"}</p>
        </div>
        <div className='bg-slate-50 px-3 py-6 rounded-b-2xl shadow-xl mb-5'>
            <div className='h-6 rounded-full bg-slate-300 overflow-hidden mt-5'>
                <div 
                    className={`h-6 rounded-full text-white text-sm flex items-center justify-center opacity-60 ${percentage > 80 ? "bg-red-600" : "bg-purple-800"}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}>
                    {percentage}%
                </div>
            </div>
                 <p className={`mt-7 font-medium ${statusColor}`}>{statusMessage}</p>
             </div>
            </div>
       </div>
    </div>
    )
}

export default Budget




