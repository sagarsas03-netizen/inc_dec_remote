import React, { useState } from 'react'
function Score () {
    const[score,setScore]=useState(0);

  return (
<div className="min-h-screen flex items-center justify-center bg-linear-to-l from-indigo-500 via-red-500 to-pink-500">
    <div className="bg-white p-10 rounded-2xl shadow-lg shadow-green-500 text-center w-[400px]">
        <h2 className="text-2xl font-bold text-gray-700">
            Cricket  Score</h2>
            <p  classname="text-grey-500 md-6">
                State Exmaple Using <br /> <span
                 className="font-bold"> useState()</span>
            </p>
            <h1 className="text-7xl font-bold text-indigo-600 md-8">{score}</h1>
            <button className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300 hover:bg-beige-8000 
white-space: normal m-2"onClick={()=>setScore(score+1)}>
                Increment
            </button>
            
               <button className="bg-red-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300 hover:bg-beige-8000 m-2"onClick={()=>setScore(score>0? score-1:0)}>
                decrement
            </button>
            

                  <button className="bg-yellow-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300 hover:bg-beige-8000 m-2"onClick={()=>setScore(0)}>
                reset
            </button>
    </div>
      
    </div>
  )
}

export default Score