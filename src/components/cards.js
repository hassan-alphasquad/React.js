import React from 'react'
import { NavLink,} from "react-router-dom";
const cards = () => {
  return (
    <>

      <div className="mb-10 grid grid-cols-2 md:grid-cols-3 gap-6 p--1fr">
     <div className="h-52 w-56 bg-gradient-to-tr to-slate-400 from-slate-200 p-4  rounded relative mx-auto">
          <h2 className="text-xl font-bold mb-2">Pakistan</h2>
  <p className="text-gray-600 mb-4">This is a description of the card. You can write anything here to explain the content.</p>
  <NavLink to ="Pakistan/"> <button className="bg-slate-600 text-white px-4 py-2 rounded hover:bg-slate-700">Read More</button></NavLink>
      </div>
      <div className="h-52 w-56 bg-gradient-to-tr to-slate-400 from-slate-200 p-4  rounded relative mx-auto">
          <h2 className="text-xl font-bold mb-2">America</h2>
  <p className="text-gray-600 mb-4">This is a description of the card. You can write anything here to explain the content.</p>
  <NavLink to ="America/"><button className="bg-slate-600 text-white px-4 py-2 rounded hover:bg-slate-700">Read More</button></NavLink>
      </div>
      <div className="h-52 w-56 bg-gradient-to-tr to-slate-400 from-slate-200 p-4  rounded relative mx-auto">
          <h2 className="text-xl font-bold mb-2">England</h2>
  <p className="text-gray-600 mb-4">This is a description of the card. You can write anything here to explain the content.</p>
 <NavLink to ="England/"><button className="bg-slate-600 text-white px-4 py-2 rounded hover:bg-slate-700">Read More</button></NavLink>
      </div>
      <div className="h-52 w-56 bg-gradient-to-tr to-slate-400 from-slate-200 p-4  rounded relative mx-auto">
          <h2 className="text-xl font-bold mb-2">Africa</h2>
  <p className="text-gray-600 mb-4">This is a description of the card. You can write anything here to explain the content.</p>
 <NavLink to ="Africa/"><button className="bg-slate-600 text-white px-4 py-2 rounded hover:bg-slate-700">Read More</button></NavLink>
      </div>
      <div className="h-52 w-56 bg-gradient-to-tr to-slate-400 from-slate-200 p-4  rounded relative mx-auto">
          <h2 className="text-xl font-bold mb-2">India</h2>
  <p className="text-gray-600 mb-4">This is a description of the card. You can write anything here to explain the content.</p>
 <NavLink to ="India/"><button className="bg-slate-600 text-white px-4 py-2 rounded hover:bg-slate-700">Read More</button></NavLink>
      </div>
      <div className="h-52 w-56 bg-gradient-to-tr to-slate-400 from-slate-200 p-4  rounded relative mx-auto">
          <h2 className="text-xl font-bold mb-2">Qatar</h2>
  <p className="text-gray-600 mb-4">This is a description of the card. You can write anything here to explain the content.</p>
 <NavLink to ="Qatar/"><button className="bg-slate-600 text-white px-4 py-2 rounded hover:bg-slate-700">Read More</button></NavLink>
      </div>
     
      </div> 
    </>
  )
}

export default cards