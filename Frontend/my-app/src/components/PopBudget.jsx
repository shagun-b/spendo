import React,{useState} from 'react'
import { TbXboxX } from "react-icons/tb";
import axios from 'axios';
const PopBudget = ({onClose}) => {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    const handleSubmit = async() => {
      const token = localStorage.getItem("token");
      try {
        const res=await axios.post("http://localhost:8000/api/v1/user/addbudget", {
          title,
          amount
        },{headers: {Authorization: `Bearer ${token}`}});

        alert("budget added successfully ✅");
        // const newBudget=res.data.budget
        // console.log(newBudget)
        onClose(); // close modal after saving
      } catch (err) {
        console.error(err);
        alert("Failed to add budget ❌");
      }
  };
  return (
    <div className="fixed inset-0 bg-slate-100 bg-opacity-30 backdrop-blur-sm flex justify-center items-center flex-col">
         <div>
                 <TbXboxX className="ms-52 mb-3 cursor-pointer" onClick={onClose} />
        </div>
         <div className="flex justify-center items-center flex-col bg-purple-800/90 p-5 rounded-3xl w-fit">
         <label className="text-white font-semibold">Title</label>
                <input
                  type="text"
                  placeholder="Enter Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-purple-100 rounded-3xl py-1.5 px-2 my-2 mx-3 focus:outline-none"
                />
        
                <label className="text-white font-semibold">Amount</label>
                <input
                  type="text"
                  placeholder="Enter Value"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-purple-100 rounded-3xl py-1.5 px-2 my-2 mx-3 focus:outline-none"
                />
                <button className="text-purple-800 font-semibold bg-purple-200 rounded-2xl my-4 mx-3 px-4" onClick={handleSubmit}>
                    Add
                </button>
    </div>
    </div>
  )
}

export default PopBudget