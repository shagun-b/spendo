import React, { useState, useEffect } from 'react'
import { MdDeleteOutline } from "react-icons/md";
import { TbXboxX } from "react-icons/tb";
import { FaArrowTrendDown, FaArrowTrendUp } from "react-icons/fa6";
import burger from "../assets/burger.png"
import travel from "../assets/travel.png"
import grocery from "../assets/grocery.png"
import shopping from "../assets/shopping.png"
import salary from "../assets/salary.png"
import axios from 'axios';

const Transfer = ({ expenses, setExpenses, onClose }) => {
    const categoryIcons = {
        travel: travel,
        food: burger,
        shopping: shopping,
        grocery: grocery,
        other: salary
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8000/api/v1/user/deleteexpense/${id}`);
            setExpenses(expenses.filter((box) => box._id !== id));
            console.log("deleted", id);
        } catch (error) {
            console.log("error", error);
        }
    };



    return (
        <div className='flex flex-col fixed inset-0 bg-slate-300 bg-opacity-30 backdrop-blur-sm justify-center items-center '>
            <div className='flex justify-end w-6/12'>
                <TbXboxX className="mb-3 cursor-pointer mt-28 size-6" onClick={onClose} />
            </div>
            <div className="bg-white w-6/12 overflow-y-auto mb-10 rounded-md">
                <h3 className='flex ms-5 py-3 text-3xl font-bold'><FaArrowTrendDown className='mr-2 text-red-500' />Expenses</h3>
                {expenses.map((items, index) => {
                    const formattedDate = new Date(items.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                    });
                    return (
                        <div className="group flex justify-between px-3 py-3 hover:bg-slate-100 hover:rounded-xl transition-colors duration-200" >
                            <span>
                                <img
                                    src={categoryIcons[items.category]}
                                    className="w-7 h-7 inline me-3"
                                />
                            </span>
                            <span className="flex-1 ms-2 text-left text-lg flex flex-col group-hover:opacity-80">
                                <span className="font-medium">{items.title}</span>
                                <span className="text-sm text-gray-500">{formattedDate}</span>
                            </span>
                            <span
                                className={`flex justify-center items-center text-right font-semibold text-xl rounded-lg py-1 w-28 
                                                                            ${items.type === "income"
                                        ? "text-green-600 bg-green-100"
                                        : "text-red-600 bg-red-100"}`}
                            >
                                {items.type === "income" ? (
                                    <>
                                        +{items.amount}
                                        <FaArrowTrendUp className="text-green-600 ms-1" />
                                    </>
                                ) : (
                                    <>
                                        -{items.amount}
                                        <FaArrowTrendDown className="text-red-600 ms-1" />
                                    </>
                                )}
                            </span>
                            <MdDeleteOutline
                                className="font-bold size-6 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                                onClick={() => handleDelete(items._id)}
                            />
                        </div>
                    );
                })}

            </div>
        </div>
    );
};

export default Transfer;
