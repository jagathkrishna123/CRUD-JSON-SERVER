import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Create = () => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: ''
  })
const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault()
    axios.post('http://localhost:3000/users',values)
    .then(res => {console.log(res);
      navigate('/')
    })
    .catch(err => console.log(err))
  }
  
  return (
  
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
  <div className="bg-white shadow-md rounded-lg p-6 w-80">
    <h1 className="text-xl font-semibold text-center mb-4">Add a User</h1>
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
          onChange={e=> setValues({...values, name: e.target.value}) }
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
          onChange={e=> setValues({...values, email: e.target.value})}
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone:</label>
        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
          onChange={e=> setValues({...values, phone: e.target.value})}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
      >
        Submit
      </button>
      <Link
        to="/"
        className="block text-center text-sm text-blue-600 hover:underline"
      >
        Back
      </Link>
    </form>
  </div>
</div>

  )
}

export default Create