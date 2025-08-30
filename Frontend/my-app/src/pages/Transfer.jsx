import React from 'react'
import { MdDeleteOutline } from "react-icons/md";
import { FaArrowTrendDown, FaArrowTrendUp } from "react-icons/fa6";
import burger from "../assets/burger.png"
import travel from "../assets/travel.png"
import grocery from "../assets/grocery.png"
import shopping from "../assets/shopping.png"
import salary from "../assets/salary.png"
import axios from 'axios';

const Transfer = ({ onAdd, expenses, setExpenses, highlightedId,onE,onT,onF,onS,onG}) => {
    const categoryIcons = {
        travel: travel,
        food: burger,
        shopping: shopping,
        grocery: grocery,
        other: salary
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8000/api/v1/user/deleteexpense/${id}`)
            setExpenses(expenses.filter((box) => box._id !== id));
            console.log("deleted", id)
        } catch (error) {
            console.log("error", error)
        }
    }

    return (
        <div className='w-full md:ms-44 flex flex-col items-center'>
            <div className='mt-20  p-3 flex flex-col min-h-128 sm:w-10/12 mx-9 '>
                <div className='flex justify-between border-b items-center opacity-60 bg-purple-800 text-white py-7 rounded-2xl px-5'>
                    <h3 className='text-4xl font-poppins font-bold mb-1'>Overall</h3>
                    <button
                        className='md:text-md text-sm font-semibold bg-white text-purple-800 rounded-xl w-2/12 md:w-30 h-10 ms-52 px-2 hover:bg-gray-100 hover:text-purple-800 cursor-pointer'
                        onClick={onAdd}>
                        <span className='hidden sm:block'>+ Add Transaction</span>
                        <span className='block sm:hidden'>+ Add</span>
                    </button>
                </div>

                {/* Recent transactions */}
                <div className='flex flex-col justify-center w-full h-auto py-3 flex-wrap lg:flex-nowrap b md:mt-10 rounded-2xl'>
                    <div className='flex flex-col '>
                        <div className='flex justify-between items-center bg-white rounded-t-2xl pt-3'>
                            <h3 className='flex text-4xl font-poppins font-bold px-4 pt-3 mb-3'>
                                <FaArrowTrendDown className='mr-2 text-red-500' />Recent transactions
                            </h3>
                            <p className='me-4 text-gray-600 cursor-pointer'onClick={onE}>See Details</p>
                        </div>
                        <div className='flex'>
                            <div className="flex flex-col w-6/12 bg-white px-4 py-2 rounded-bl-2xl ">
                                {expenses.slice(0, 7).map((items, index) => {
                                    const formattedDate = new Date(items.createdAt).toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "short",
                                    });

                                    return (
                                        <div key={index} className= {`group flex justify-betwee py-4 items-center
                      ${highlightedId === items._id
                                                ? "bg-slate-100 rounded-xl"
                                                : "hover:bg-slate-100 hover:rounded-xl transition-colors duration-200"
                                            }`}>
                                            <span>
                                                <img
                                                    src={categoryIcons[items.category]}
                                                    className="w-8 h-8 inline me-3"
                                                />
                                            </span>

                                            <span className="flex-1 ms-2 text-lg flex flex-col">
                                                <span className="font-medium me-1">{items.title}</span>
                                                <span className="text-sm text-gray-500 hidden sm:block">{formattedDate}</span>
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
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="flex flex-col w-6/12 bg-white px-4 py-2 rounded-br-2xl">
                                {expenses.slice(7,14).map((items, index) => {
                                    const formattedDate = new Date(items.createdAt).toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "short",
                                    });

                                    return (
                                        <div key={index} className="flex justify-between py-4 items-center">
                                            <span>
                                                <img
                                                    src={categoryIcons[items.category]}
                                                    className="w-8 h-8 inline me-3"
                                                />
                                            </span>

                                            <span className="flex-1 ms-2 text-lg flex flex-col">
                                                <span className="font-medium me-1">{items.title}</span>
                                                <span className="text-sm text-gray-500 hidden sm:block ">{formattedDate}</span>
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
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories Section */}
            <div className='flex flex-col min-h-128 w-10/12 mx-9 lg:mx-28 mt-3'>
                <div className='flex h-auto w-full'>
                    {/* Travel */}
                    <div className='flex flex-col me-3 w-6/12'>
                        <div className='bg-white p-2 rounded-2xl h-full mt-7'>
                            <div className='flex flex-col sm:flex-row justify-between sm:items-center'>
                                <h4 className='flex items-center gap-2 font-bold text-3xl mb-3 w-40 bg-white px-3 py-1 rounded-2xl'>
                                    <img src={travel} className="w-8 h-8 inline" />Travel
                                </h4>
                                <p className='sm:me-4 text-gray-600 sm:mb-4 ml-4 text-xs sm:text-base cursor-pointer'onClick={onT}>See Details</p>
                            </div>
                            {expenses.filter(items => items.category === 'travel').slice(0, 4).map((items, index) => {
                                const formattedDate = new Date(items.createdAt).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                });
                                return (
                                    <div
                                        key={index}
                                        className={`group flex justify-between items-center px-3 py-3 
                      ${highlightedId === items._id
                                                ? "bg-purple-800bg-slate-100 text-white rounded-xl"
                                                : "hover:bg-slate-100 hover:rounded-xl transition-colors duration-200"
                                            }`}
                                    >
                                        <span className="flex-1 mx-2 text-left text-lg flex flex-col group-hover:opacity-80">
                                            <span className="font-medium">{items.title}</span>
                                            <span className="text-sm text-gray-500 hidden sm:block">{formattedDate}</span>
                                        </span>
                                        <span className="flex justify-center items-center h-9 text-xl font-semibold group-hover:opacity-80 text-red-600 bg-red-100 rounded-lg w-28">
                                            -{items.amount}
                                            <FaArrowTrendDown className='text-red-600 ms-1' />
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

                    {/* Food */}
                    <div className='flex flex-col w-6/12'>
                        <div className='bg-white p-2 rounded-2xl h-full mt-7'>
                            <div className='flex flex-col sm:flex-row justify-between sm:items-center'>
                                <h4 className='flex items-center gap-2 font-bold text-3xl mb-3 w-40 bg-white px-3 py-1 rounded-2xl'>
                                    <img src={burger} className="w-8 h-8 inline" />Food
                                </h4>
                                <p className='sm:me-4 text-gray-600 sm:mb-4 ml-4 text-xs sm:text-base cursor-pointer'onClick={onF}>See Details</p>
                            </div>
                            {expenses.filter(items => items.category === 'food').slice(0, 4).map((items, index) => {
                                const formattedDate = new Date(items.createdAt).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                });
                                return (
                                    <div
                                        key={index}
                                        className={`group flex justify-between items-center px-3 py-3 
                      ${highlightedId === items._id
                                                ? "bg-slate-100 text-white rounded-xl"
                                                : "hover:bg-slate-100 hover:rounded-xl transition-colors duration-200"
                                            }`}
                                    >
                                        <span className="flex-1 mx-2 text-lg flex flex-col group-hover:opacity-80">
                                            <span className="font-medium">{items.title}</span>
                                            <span className="text-sm text-gray-500 hidden sm:block">{formattedDate}</span>
                                        </span>
                                        <span className="flex justify-center items-center text-xl font-semibold group-hover:opacity-80 text-red-600 bg-red-100 px-2 rounded-lg w-28 h-9">
                                            -{items.amount}
                                            <FaArrowTrendDown className='text-red-600 ms-1' />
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
                </div>

                <div className='flex h-auto mb-16'>
                    {/* Shopping */}
                    <div className='flex flex-col w-1/2 me-3'>
                        <div className='bg-white p-2 rounded-2xl mt-12 h-full'>
                           <div className='flex flex-col lg:flex-row justify-between lg:items-center'>
                                <h4 className='flex items-center gap-2 font-bold text-3xl mb-3 w-40 bg-white px-3 py-1 rounded-2xl'>
                                    <img src={shopping} className="w-8 h-8 inline" />Shopping
                                </h4>
                                <p className='sm:me-4 text-gray-600 sm:mb-4 ml-4 text-xs sm:text-base cursor-pointer'onClick={onS}>See Details</p>
                            </div>
                            {expenses.filter(items => items.category === 'shopping').slice(0, 4).map((items, index) => {
                                const formattedDate = new Date(items.createdAt).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                });
                                return (
                                    <div
                                        key={index}
                                        className={`group flex justify-between items-center px-3 py-3 
                      ${highlightedId === items._id
                                                ? "bg-slate-100 text-white rounded-xl "
                                                : "hover:bg-slate-100 hover:rounded-xl transition-colors duration-200"
                                            }`}
                                    >
                                        <span className="flex-1 mx-2 text-lg flex flex-col group-hover:opacity-80">
                                            <span className="font-medium">{items.title}</span>
                                            <span className="text-sm text-gray-500 hidden sm:block">{formattedDate}</span>
                                        </span>
                                        <span className="flex justify-center items-center h-9 text-xl font-semibold group-hover:opacity-80 text-red-600 bg-red-100 px-2 rounded-lg w-28">
                                            -{items.amount}
                                            <FaArrowTrendDown className='text-red-600 ms-1' />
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

                    {/* Grocery */}
                    <div className='flex flex-col w-1/2'>
                        <div className='bg-white p-2 rounded-2xl h-full mt-12'>
                            <div className='flex flex-col lg:flex-row justify-between lg:items-center'>
                                <h4 className='flex items-center gap-2 font-bold text-3xl mb-3 w-40 bg-white px-3 py-1 rounded-2xl'>
                                    <img src={grocery} className="w-8 h-8 inline" />Grocery
                                </h4>
                                <p className='sm:me-4 text-gray-600 sm:mb-4 ml-4 text-xs sm:text-base cursor-pointer'onClick={onG}>See Details</p>
                            </div>
                            {expenses.filter(items => items.category === 'grocery').slice(0, 4).map((items, index) => {
                                const formattedDate = new Date(items.createdAt).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                });
                                return (
                                    <div
                                        key={index}
                                        className={`group flex justify-between items-center px-3 py-2 
                      ${highlightedId === items._id
                                                ? "bg-slate-100 text-white rounded-xl"
                                                : "hover:bg-slate-100 hover:rounded-xl transition-colors duration-200"
                                            }`}
                                    >
                                        <span className="flex-1 mx-2 text-lg flex flex-col group-hover:opacity-80">
                                            <span className="font-medium">{items.title}</span>
                                            <span className="text-sm text-gray-500 hidden sm:block">{formattedDate}</span>
                                        </span>
                                        <span className="flex justify-center items-center h-9 text-xl font-semibold group-hover:opacity-80 text-red-600 bg-red-100 px-2 rounded-lg w-28">
                                            -{items.amount}
                                            <FaArrowTrendDown className='text-red-600 ms-1' />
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
                </div>
            </div>
        </div>
    )
}

export default Transfer
