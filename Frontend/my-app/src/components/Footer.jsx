import React from 'react'

const Footer = () => {
  return (
    <div className=' flex justify-around items-center bg-purple-800 w-screen h-auto text-white py-4 '>
        <h2 className='font-bold text-3xl hidden lg:block '>Made <br/> with love</h2>
        <div className='mx-6'>
            <h4 className='font-bold text-xl '>Connect</h4>
            <ul className='text-gray-100'>
                <li>Git Hub</li>
                <li>Instagram</li>
                <li>Linkedin</li>
                <li>Gmail</li>
            </ul>
        </div>
        <div className='mr-10'>
            <h4 className='font-bold text-xl'>About Us</h4>
            <ul className='text-gray-100'>
                <li>Our Company</li>
                <li>Contact Us</li>
                <li>Podcasts</li>
                <li>Reviews</li>
            </ul>
        </div>
        <div className='me-3 hidden md:block'>
            <h4 className='font-bold text-xl '>All your biz stuff</h4>
            <p className='text-gray-100'>One chill place.
                From sales to socials, money to merch — we keep it all<br/>
                 in sync so you can focus on the glow-up, not the chaos.</p>
        </div>
    </div>
  )
}

export default Footer