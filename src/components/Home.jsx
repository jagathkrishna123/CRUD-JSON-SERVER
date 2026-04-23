import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar'

const Home = () => {
    // const navigate = useNavigate();
    const [data, setData] = useState([])
    
    useEffect(()=> {
        axios.get('http://localhost:3000/users')
        .then(res => setData(res.data))
        .catch(err => console.log(err))
    },[])

    const handleDelete = (id) => {
    const confirm = window.confirm("Would you like to Delete");
    if(confirm) {
      axios.delete('http://localhost:3000/users/'+id)
      .then(res => {
        location.reload()
      }).catch(err => console.log(err));
    }
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-100 gap-3">
  <h1 className="text-2xl font-semibold mb-6">List of Users</h1>
  <div className="bg-white rounded-xl shadow-md p-6 w-fit">
    <div className='flex flex-row justify-between'>
      <div><Link to='/create' className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded cursor-pointer mb-2">ADD +</Link></div>
       
      {/* <SearchBar data={data} onDelete={handleDelete} /> */}
    </div>
    <table className="border-collapse text-sm">
      <thead>
        <tr className="bg-gray-100">
          <th className="px-4 py-2">ID</th>
          <th className="px-4 py-2">Name</th>
          <th className="px-4 py-2">Email</th>
          <th className="px-4 py-2">Phone</th>
          <th className="px-4 py-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((d, i) => (
          <tr key={i} className="border-t text-center">
            <td className="px-4 py-2">{d.id}</td>
            <td className="px-4 py-2">{d.name}</td>
            <td className="px-4 py-2">{d.email}</td>
            <td className="px-4 py-2">{d.phone}</td>
            <td className="px-4 py-2 space-x-2">
              <Link to={`/read/${d.id}`} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded cursor-pointer">Read</Link>
              <Link to={`/update/${d.id}`} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded cursor-pointer">Edit</Link>
              <button onClick={e=> handleDelete(d.id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded cursor-pointer">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

  )

}

export default Home