import React from 'react'

const PDropdown = ({handleLogout}) => {
  return (
    <div className='bg-white w-35 rounded-md p-2'>
        <p className='cursor-pointer rounded-md py-0.5 px-1.5 transition-all duration-0.8 ease 
                 hover:bg-purple-800 hover:opacity-60 hover:text-white' onClick={()=> {console.log("Logout clicked!"); handleLogout();}} >Logout</p>
    </div>
  )
}

export default PDropdown