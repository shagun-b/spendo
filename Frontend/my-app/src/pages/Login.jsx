import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import report from '../assets/report.jpg'

const Login = ({setUser,children}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate=useNavigate()

    const getData = (e) => {
    const { name, value } = e.target;
    if (name === "email") {
        setEmail(value);
    } else if (name === "password") {
        setPassword(value);
    }
};
    const handleLogin=async()=>{
        try {
            const res=await axios.post('http://localhost:8000/api/v1/user/login',{
                email,password
            })
            alert(res.data.message);
            localStorage.setItem("token",res.data.token)
            localStorage.setItem("user", JSON.stringify(res.data.user));
            setUser(true);
            navigate('/Transfer')
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }


    return (
        <div className='flex flex-col'> 
        <div className='flex justify-center md:justify-between items-center min-h-screen w-screen'>
            <div className='bg-purple-100 lg:w-1/2 min-h-96 rounded-e-3xl hidden md:flex flex-col'>
                <img src={report} className='md:w-11/12 rounded-2xl shadow-lg md:ms-16 lg:ms-28 mb-8' />
                <h3 className='  text-purple-800 opacity-60 ms-3  font-serif text-[min(10vw,2.6rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Don’t just spend. Understand.</h3>
            </div>
            <div className='bg-purple-100 flex flex-col justify-center items-center w-1/2 md:w-4/12 lg:w-1/4 h-96 mx-10 lg:me-36 rounded-3xl'>
                <h3 className='  text-purple-800 opacity-60 font-serif text-center text-[min(10vw,3rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Login</h3>
                <input type='text' placeholder='Email' className='bg-purple-50 m-2 p-1 rounded-xl w-3/4 md:w-52' name='email' value={email} onChange={getData}></input>
                <input type="password" placeholder='Password' className='bg-purple-50 m-2 p-1 rounded-xl w-3/4 md:w-52'name='password' value={password} onChange={getData}></input>
                <button className=' bg-purple-800 opacity-60 m-2 p-2 rounded-xl cursor-pointer text-white font-semibold' onClick={handleLogin}>Login</button>
                <p className='mt-2 mx-2 text-gray-500 text-[min(5vw,1rem)] leading-[150%] tracking-[-0.01em]'>Don't Have Account?<Link to='/Signup'>
                <span className=' text-purple-800 opacity-60 cursor-pointer font-semibold text-[min(5vw,1rem)] leading-[150%] tracking-[-0.01em]'> Sign up</span></Link></p>
            </div>
            </div>
            {children}
            </div>
        
    )
}

export default Login