import React from 'react'
import SearchButton from './SearchButton'

const Navbar = () => {
  return (
    <div className='flex justify-between px-4 items-center bg-slate-500'>
        <div className='flex items-center text-3xl font-medium'>
        <img className='w-15' src="/images-removebg-preview.png" alt="" />
        <h1 className='select-none'>Random</h1>
        </div>
        <div className='ml-25'><SearchButton/></div>
        <div className='space-x-4 mx-4 font-normal'>
        <a href="#" className='hover:bg-sky-400 hover:animate-pulse hover:text-black rounded-2xl px-2 py-1 text-white'>Home</a>
        <a href="#" className='hover:bg-sky-400 hover:animate-pulse hover:text-black rounded-2xl px-2 py-1 text-white'>About</a>
        <a href="#" className='hover:bg-sky-400 hover:animate-pulse hover:text-black rounded-2xl px-2 py-1 text-white'>Contact</a>
        
        </div>
    </div>
  )
}

export default Navbar