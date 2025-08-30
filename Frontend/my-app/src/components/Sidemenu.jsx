import React,{useEffect, useState} from 'react'
import { CiViewList } from "react-icons/ci";
import { LuChartBarBig } from "react-icons/lu";
import { FaCog } from 'react-icons/fa'
import { CgProfile } from 'react-icons/cg';
import { FaChartPie } from "react-icons/fa";
import Dropdown from './SDropdown';
import { Link } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';
import avatar from '../assets/hacker.png'


const Sidemenu = ({user}) => {
  const[drop,setDrop]=useState(false)
  const[username,setUserName]=useState('')
  
  useEffect(()=>{
    document.addEventListener('mousedown',()=>{
      setDrop(false)
    });
    const token = localStorage.getItem("token");
    if (token) {
    const decoded = jwtDecode(token);
    setUserName(decoded.username)}
  });
  return (
    <div>
      {user &&(<>
        <aside className=' fixed hidden md:flex flex-col justify-between font-poppins bg-white w-52 h-full pt-24 px-1 pb-2 '>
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
                <p className='flex font-poppins text-xl mb-2 cursor-pointer rounded-xl py-1.5 transition-all duration-0.3 ease 
                hover:bg-purple-800 hover:opacity-60 hover:text-white'><FaChartPie size={19} className="mx-2.5 my-1" />Budget</p>
                </Link>
            </div>
            <div>
                <p className='flex text-xl mb-4 cursor-pointer rounded-xl py-1.5 transition-all duration-0.3 ease 
                hover:bg-purple-800 hover:text-white' onClick={()=>setDrop(!drop)}><FaCog size={19} className="mx-2.5 my-1" />Settings</p>
                {drop && (
                    <div className="fixed bottom-2 left-45 ml-52">
                      <Dropdown />
                    </div>
                  )}
            </div>
        </aside>
      </>)}
    </div>
  )
}

export default Sidemenu