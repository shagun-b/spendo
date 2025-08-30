import React from 'react'
import main from '../assets/main.png'
import budget from '../assets/budget.jpg'
import report from '../assets/report.jpg'

const Home = ({children}) => {
  return (
    <div className='bg-white min-h-screen w-screen'>
      <div className='flex items-center flex-col'>
        <h3 className='pt-20 font-fraunces text-[min(10vw,4.5rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Track Every Penny</h3>
        <p className='text-center text-[min(10vw,1.2rem)] mx-10 leading-[150%] tracking-[0.005rem]'>No more hunting through piles of receipts — we’ve got it all sorted.
          Your spending reports are ready whenever you are.</p>
        <button className='bg-purple-800 text-white font-semibold py-1 px-2 my-3 rounded-full'>Start now - For free</button>
        <p className='text-center text-gray-400 mx-10 mb-24 leading-[150%] tracking-[0.005rem]'>Free forever. Limitless tracking for everyone.</p>
      </div>
      <div className='bg-slate-100 w-screen sm:h-72 h-52 lg:mt-24 sm:mt-10 rounded-t-[100vw] flex justify-center relative shadow-lg'>
            <img src={main} className=' lg:h-96 md:h-80 sm:h-72 h-60 w-8/12 lg:mx-20 md:mx-16 absolute -top-8 sm:-top-0 md:-top-8 lg:-top-24 rounded-lg' />
      </div>
      
      <div className='flex md:flex-nowrap md:flex-row flex-col-reverse mt-32 items-center w-screen'>
        <div className='bg-slate-100 md:w-1/2 h-48 rounded-e-full flex justify-center items-center'>
            <img src={budget} className='lg:h-72 md:h-56 w-110 sm:w-130 md:w-9/12 rounded-2xl shadow-lg' />
        </div>
        <div className='flex flex-col items-center justify-center md:w-1/2 md:mb-0 mb-20'>
          <h4 className='font-fraunces text-center text-[min(10vw,2.75rem)] leading-[130%] tracking-[-0.015em] font-semibold mx-4' >Smarter tracking, bigger savings</h4>
          <p className='text-center text-[min(10vw,1.2rem)] mx-10 leading-[150%] tracking-[0.005rem]'>Our tracker lets you log income and expenses into predefined categories, set budgets, and see where your money goes — helping you maximize savings effortlessly.</p>
        </div>

      </div>
      <div className='flex md:flex-nowrap md:flex-row flex-col mt-32 items-center w-screen'>

        <div className='flex flex-col items-center justify-center md:w-1/2 md:mb-0 mb-20'>
          <h4 className='font-fraunces text-center text-[min(10vw,2.75rem)] leading-[130%] tracking-[-0.015em] font-semibold mx-4' >Data that works for you</h4>
          <p className='text-center text-[min(10vw,1.2rem)] mx-10 leading-[150%] tracking-[0.005rem]'>Analyze spending patterns, track growth, and export reports in one click</p>
        </div>

        <div className='bg-slate-100 md:w-1/2 h-48 rounded-s-full mb-4 flex justify-center items-center'>
              <img src={report} className='lg:h-72 md:h-56 w-110 sm:w-130 md:w-9/12 rounded-2xl shadow-lg' />
        </div>

      </div>
      <h3 className='font-fraunces text-center text-[min(10vw,2.75rem)] leading-[130%] tracking-[-0.015em] font-semibold mx-4 mt-28'>Reviews</h3>
      <div className='grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] grid-auto-rows-[10px] gap-5 mt-10 mx-10 text-start text-[min(10vw,1rem)] leading-[150%] tracking-[0.005rem]'>
        <div className='bg-purple-100 text-purple-900 row-span-4 rounded-3xl p-3'>
          <h4 className=' text-black font-fraunces text-start text-[min(10vw,1.3rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Ash</h4>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quae, modi nobis quaerat a accusantium repellat assumenda deserunt odit laudantium ut recusandae quod neque eius praesentium deleniti, iste quo minima fugiat.</p>
        </div>
        <div className='bg-purple-100  text-purple-900 row-span-2 rounded-3xl p-3'>
          <h4 className=' text-black font-fraunces text-start text-[min(10vw,1.3rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Bells</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut mollitia, reprehenderit maiores aliquam fugit laudantium quibusdam eligendi quaerat molestias! Veritatis sunt rerum esse hic quisquam nam velit, culpa cumque sapiente.</p>
        </div>
        <div className='bg-purple-100  text-purple-900 row-span-3 rounded-3xl p-3'>
          <h4 className=' text-black font-fraunces text-start text-[min(10vw,1.3rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Larry</h4>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Similique praesentium sed iste fuga aut debitis aspernatur odio! Aspernatur, magni beatae voluptatibus delectus eligendi totam distinctio reprehenderit? Vero obcaecati libero totam!</p>
        </div>
        <div className='bg-purple-100  text-purple-900 row-span-4 rounded-3xl p-3  mb-20 '>
          <h4 className=' text-black font-fraunces text-start text-[min(10vw,1.3rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Tanish</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae voluptatibus debitis voluptatem repudiandae omnis quisquam animi id facilis ea saepe nihil minima, tempora sunt ut autem obcaecati ipsa molestiae. Veniam?</p>
        </div>
        <div className='bg-purple-100  text-purple-900 row-span-3 rounded-3xl p-3  mb-20'>
          <h4 className=' text-black font-fraunces text-start text-[min(10vw,1.3rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Susan</h4><p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, atque rerum! Quaerat amet officiis ipsam, at, ipsa quod eligendi ab quisquam, fugit hic neque! Hic inventore iusto debitis tempora quis.</p>
          </div>
        <div className='bg-purple-100  text-purple-900 row-span-2 rounded-3xl p-3 mb-20'>
          <h4 className=' text-black font-fraunces text-start text-[min(10vw,1.3rem)] leading-[130%] tracking-[-0.015em] font-semibold'>Cherry</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat earum dignissimos harum architecto? Saepe quasi doloremque aut rem sint perspiciatis? Explicabo accusamus nemo animi maiores similique vel earum sint harum.</p>
        </div>
      </div>
      {children}
    </div>
  )
}

export default Home