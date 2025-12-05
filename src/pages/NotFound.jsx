import React from 'react'
import { FaExclamationTriangle } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='text-center flex flex-col h-96 items-center justify-center'>
        <FaExclamationTriangle className='text-yellow-400 text-6xl mb-4'/>
        <h1 className="text-6xl mb-4 font-bold">404 NOT FOUND</h1>
        <p className="text-xl mb-5">This page doesn't exist</p>
        <Link to="/" className="text-white bg-indigo-700 hover:bg-indigo-900 rounded-md px-3 py-2 mt-4">Go back</Link>
      
    </div>
  )
}

export default NotFound
