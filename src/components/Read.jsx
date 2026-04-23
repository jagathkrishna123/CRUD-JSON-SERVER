import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const Read = () => {
      const [data, setData] = useState([])
      const {id} = useParams();
      
    useEffect(()=> {
        axios.get('http://localhost:3000/users/'+ id)
        .then(res => setData(res.data))
        .catch(err => console.log(err))
    },[])
  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">
  <div className="bg-white shadow-md rounded-lg p-6 w-80 text-center">
    <h3 className="text-lg font-semibold mb-4">Detail of User</h3>

    <div className="text-left space-y-2 mb-4">
      <p><span className="font-medium">Name:</span> {data.name}</p>
      <p><span className="font-medium">Email:</span> {data.email}</p>
      <p><span className="font-medium">Phone:</span> {data.phone}</p>
    </div>

    <div className="flex justify-between">
      <Link
        to={`/update/${id}`}
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
      >
        Edit
      </Link>
      <Link
        to="/"
        className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition"
      >
        Back
      </Link>
    </div>
  </div>
</div>

  )
}

export default Read