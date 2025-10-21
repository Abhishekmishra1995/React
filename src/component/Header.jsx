import React, { useState, useEffect } from "react";
import assets from '../assets/assets'

const Header = () => {
      const [loaded, setLoaded] = useState(false);

      useEffect(() => {
    setLoaded(true); // trigger animation on mount
  }, []);
  return (
    <div className='w-full h-20 bg-blue-50 p-3'>
        
        <div className={`flex gap-4 items-center justify-between transition-opacity duration-9000 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}>
            <img className='cursor-pointer' src={assets.logo}/>
            <div className='flex items-center'>
                <li className='flex gap-5'>
                   <ol className='cursor-pointer font-semibold'>Home</ol> 
                   <ol className='cursor-pointer font-semibold'>Cars</ol> 
                   <ol className='cursor-pointer font-semibold'>My Bookings</ol> 
                </li>
                <div className='border-[rgba(190,186,186,0.5)] border-2 rounded-full ml-5 pl-2 pr-1 py-1'>
                    <input className='outline-none border-none font-semibold' placeholder='Search here...'/>
                </div>
            </div>
            <div className='flex gap-4 cursor-pointer items-center'>
                <ol className='cursor-pointer font-semibold'>List Cars</ol>
                <div className='bg-blue-500 rounded-2xl px-3 items-center justify-center text-white h-9 w-24 hover:bg-blue-700'>
<p className='py-1.5 pl-3 font-semibold'>Login</p>
                </div>
            </div>
        </div>
        <div className='h-0.5 my-4 bg-[rgba(190,186,186,0.5)]'></div>
    </div>
  )
}

export default Header