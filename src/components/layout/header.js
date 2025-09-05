import React from 'react'
import { NavLink,} from "react-router-dom";
const Header = () => {
  return (
    <>
    <nav className='h-11 w-screen bg-slate-400 sticky top-0'>
        <ul className='flex flex-row items-center'>
            <NavLink to="/"> <li className='text-lg font-sans font-medium mx-10 my-1 cursor-pointer hover:text-gray-500 text-white '>Home</li></NavLink>
            <NavLink to="about/"> <li className='text-lg font-sans font-medium mx-10 my-1 cursor-pointer hover:text-gray-500 text-white '>About</li></NavLink>
            <NavLink to="services/"> <li className='text-lg font-sans font-medium mx-10 my-1 cursor-pointer hover:text-gray-500 text-white '>Services</li></NavLink>
            <NavLink to="Contact/"> <li className='text-lg font-sans font-medium mx-10 my-1 cursor-pointer hover:text-gray-500 text-white '>Contact</li></NavLink>
           <NavLink to="SignUp/"> <button className='relative left-10 text-lg font-sans font-medium border px-5 py-1 my-1 bg-white border-white hover:opacity-90 rounded-full'>SignUp</button></NavLink>
           <NavLink to="login/"> <button className='relative left-20 text-lg font-sans font-medium border px-5 py-1 my-1 bg-white border-white hover:opacity-90 rounded-full'>login</button></NavLink>
        </ul>
    </nav>
    </>
  )
}

export default Header