import React from 'react'

const SDropdown = () => {
  return (
    <div className= 'bg-white w-35 rounded-md p-2 '>
        <ul>
            <li className='cursor-pointer rounded-md py-0.5 px-1.5 transition-all duration-0.8 ease 
                 hover:bg-purple-800 hover:opacity-60 hover:text-white'>Help</li>
            <li className='cursor-pointer rounded-md py-0.5 px-1.5 transition-all duration-0.8 ease 
                hover:bg-purple-800 hover:opacity-60 hover:text-white'>About us</li>
            <li className='cursor-pointer rounded-md py-0.5 px-1.5 transition-all duration-0.8 ease 
                 hover:bg-purple-800 hover:opacity-60 hover:text-white'>Privacy Policy</li>
        </ul>
    </div>
  )
}

export default SDropdown