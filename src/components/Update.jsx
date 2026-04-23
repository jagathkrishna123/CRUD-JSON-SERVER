import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Update = () => {
    const [values, setValues] = useState({
      name: '',
      email: '',
      phone: ''
    })
      // const [data, setData] = useState([])
      const {id} = useParams();
    useEffect(()=> {
        axios.get('http://localhost:3000/users/'+ id)
        .then(res => setValues(res.data))
        .catch(err => console.log(err))
    },[])

    const handleUpdate = (event) => {
      event.preventDefault();
      axios.put('http://localhost:3000/users/'+id, values)
      .then(res => {console.log(res);
        navigate('/')
      })
      .catch(err => console.log(err))
    }

    const navigate = useNavigate()
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
  <div className="bg-white shadow-md rounded-lg p-6 w-80">
    <h1 className="text-xl font-semibold text-center mb-4">Update a User</h1>
    <form onSubmit={handleUpdate}>
      
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">Name:</label>
        <input
        value={values.name}
        onChange={e=> setValues({...values, name: e.target.value}) }
          type="text"
          name="name"
          placeholder="Enter Name"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"/>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">Email:</label>
        <input
        value={values.email}
        onChange={e=> setValues({...values, email: e.target.value}) }
          type="email"
          name="email"
          placeholder="Enter Email"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"/>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone:</label>
        <input
        value={values.phone}
        onChange={e=> setValues({...values, phone: e.target.value}) }
          type="text"
          name="phone"
          placeholder="Enter Phone"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"/>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
      >
        Update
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

export default Update