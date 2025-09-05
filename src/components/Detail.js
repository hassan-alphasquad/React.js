import React from 'react'

const Detail = (props) => {
  return (
  <div className="h-screen w-full p-6 bg-slate-500">
      <div className="h-96 max-w-lg  bg-slate-600 shadow-md rounded-lg p-6 my-40 mx-60 inline-block ">
        <h1 className="text-3xl font-bold mb-4 text-green-700">{props.country}</h1>

        <section id='right' className="mb-4">
          <h2 className="text-xl font-bold mb-1">{props.title}</h2>
          <ul className="list-disc list-inside text-white">
            <li><strong className='text-gray-400'>Official Name:</strong>{props.name}</li>
            <li><strong className='text-gray-400'>Capital:</strong> {props.capital}</li>
            <li><strong className='text-gray-400'>Largest City:</strong>{props.city}</li>
            <li><strong className='text-gray-400'>Population:</strong>{props.population}</li>
            <li><strong className='text-gray-400'>Currency:</strong> {props.currency}</li>
            <li><strong className='text-gray-400'>Languages:</strong>{props.language}</li>
          </ul>
        </section>
        <section>
           <img src={props.img} alt="Country" /> 
        </section>
</div>
</div>
  )
}

export default Detail