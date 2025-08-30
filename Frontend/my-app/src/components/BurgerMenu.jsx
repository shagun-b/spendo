import React,{useEffect, useState} from 'react'
import { CiViewList } from "react-icons/ci";
import { LuChartBarBig } from "react-icons/lu";
import { FaCog } from 'react-icons/fa'
import { FaChartPie } from "react-icons/fa";
import Dropdown from './SDropdown';
import { Link } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';
import avatar from '../assets/hacker.png'
import { IoIosLogOut } from "react-icons/io";

const BurgerMenu = ({handleLogout}) => {
    const[username,setUserName]=useState('')
    const[drop,setDrop]=useState(false)
  
  useEffect(()=>{
    const token = localStorage.getItem("token");
    if (token) {
    const decoded = jwtDecode(token);
    setUserName(decoded.username)}  
});
  return (
    <div >
        <aside className=' fixed top-20 right-0 flex flex-col justify-between font-poppins text-black bg-white shadow-neutral-400 shadow-xl backdrop-blur-2xl w-52 h-screen pt-8  px-1 pb-20 '>
            <div>
                <p className='flex flex-col justify-center items-center text-xl font-poppins mx-12 mt-1 text-center'><img src={avatar} className="w-13 h-12" />{username}</p>
                <br></br>
                <Link to="/Transfer">
                  <p className=' flex font-poppins text-xl cursor-pointer rounded-xl py-1.5 transition-all duration-0.3 ease 
                  hover:bg-purple-800 hover:opacity-60 hover:text-white '><CiViewList size={22} className='mt-1 mx-2 ' />Transfers</p>
                </Link>
                <br></br>
                <Link to="/Report">
                  <p className='flex font-poppins items-center text-xl cursor-pointer rounded-xl py-1.5 transition-all duration-0.3 ease 
                  hover:bg-purple-800 hover:opacity-60 hover:text-white '><LuChartBarBig size={22} className='mx-2.5 '/>Report</p>
                </Link>
                <br></br>
                <Link to="/Budget">
                <p className='flex font-poppins text-xl mb-7 cursor-pointer rounded-xl py-1.5 transition-all duration-0.3 ease 
                hover:bg-purple-800 hover:opacity-60 hover:text-white'><FaChartPie size={19} className="mx-2.5 my-1" />Budget</p>
                </Link>
                <p className='flex text-xl cursor-pointer rounded-xl py-1.5 transition-all duration-0.3 ease 
                hover:bg-purple-800 hover:opacity-60 hover:text-white' onClick={()=>setDrop(!drop)}><FaCog size={19} className="mx-2.5 my-1" />Settings</p>
                {drop && (
                    <div className="fixed bottom-56 right-56 z-10 w-32 shadow-md shadow-neutral-400 rounded-2xl">
                      <div className="relative bg-white shadow-md shadow-neutral-400 rounded-2xl">
    {/* Arrow */}
    <div className="absolute bottom-3 -right-2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-white"></div>
    
    <Dropdown />
  </div>
                    </div>
                  )}
            </div>
            <div>
                <p className='flex font-poppins text-xl cursor-pointer rounded-xl py-1.5 transition-all duration-0.3 ease 
                hover:bg-purple-800 hover:opacity-60 hover:text-white' onClick={handleLogout}><IoIosLogOut  size={19} className="mx-2.5 my-1 font-bold" />Logout</p>
            </div>
            
        </aside>
    </div>
  )
}

export default BurgerMenu