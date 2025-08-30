import React, { useState } from 'react';
import { TbXboxX } from "react-icons/tb";
import Select from 'react-select';
import axios from 'axios';

const PopModal = ({ onClose,handleExpense }) => {
  
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(null);
  const [amount, setAmount] = useState("");
  const [type,setType]=useState("expense")

  const options = [
    { value: "food", label: "Food" },
    { value: "travel", label: "Travel" },
    { value: "grocery", label: "Grocery" },
    { value: "shopping", label: "Shopping" },
    { value: "other", label: "Other" }
  ];

  const handleSubmit = async () => {
    const token = localStorage.getItem("token");
    try {
      const res=await axios.post("http://localhost:8000/api/v1/user/expense", {
        title,
        category: type === "income" ? "other" : category.value,
        amount,
        type
      },{headers: {Authorization: `Bearer ${token}`}});

      alert("Expense added successfully ✅");
      const newExpense=res.data.task
      handleExpense(newExpense)
      onClose(); // close modal after saving
    } catch (err) {
      console.error(err);
      alert("Failed to add expense ❌");
    }
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: "#f3e8ff", // light purple background
      borderRadius: "2rem",       // rounded-3xl
      width: "200px",
      border: "none",
      boxShadow: "none",
      minHeight: "1px",
      fontSize: "15px",
      fontWeight: 400,
      padding: "0px",
      marginTop: "8px",
      marginBottom: "8px",
    }),
  };

  return (
    <div className="fixed inset-0 bg-slate-100 bg-opacity-30 backdrop-blur-sm flex justify-center items-center flex-col">
      <div>
        <TbXboxX className="ms-52 mb-3 cursor-pointer" onClick={onClose} />
      </div>
      <div className="flex justify-center items-center flex-col bg-purple-800 p-5 rounded-3xl w-fit">
        <label className="text-white font-semibold">Title</label>
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-purple-100 rounded-3xl py-1.5 px-2 my-2 mx-3 focus:outline-none"
        />

        <label className="text-white font-semibold">Category</label>
        <Select
          options={options}
          styles={customStyles}
          value={category}
          onChange={(val) => setCategory(val)}
          isDisabled={type === "income"}
          
        />

        <label className="text-white font-semibold">Amount</label>
        <input
          type="text"
          placeholder="Enter Value"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="bg-purple-100 rounded-3xl py-1.5 px-2 my-2 mx-3 focus:outline-none"
        />
        <div>
          <input className='mx-1 my-3' type='radio' name='gender' id='expense' value={"expense"} onChange={(e)=>setType(e.target.value)}/>
          <label className='mr-6' htmlFor='expense'>Expense</label>
          <input className='mx-1 my-3' type='radio' name='gender' id='income' value={"income"} onChange={(e) => {setType(e.target.value)}}/>
          <label htmlFor='income'>Income</label>
        </div>
        <button
          className="text-white font-semibold bg-purple-700 rounded-2xl my-4 mx-3 px-4"
          onClick={handleSubmit}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default PopModal;