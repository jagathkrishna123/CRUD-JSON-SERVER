// src/components/SearchBar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const SearchBar = ({ data, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Filter the data only when searchTerm has value
  const filteredData =
    searchTerm.trim() === ""
      ? []
      : data.filter(
          (user) =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );

  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-fit">
      <h2 className="text-xl font-semibold mb-3 text-center">Search Users</h2>

      <div className="mb-4 flex justify-center">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or email..."
          className="w-64 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      {/* ✅ Only show table if user types something */}
      {searchTerm.trim() !== "" && (
        <table className="border-collapse text-sm w-full">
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
            {filteredData.length > 0 ? (
              filteredData.map((d, i) => (
                <tr key={i} className="border-t text-center">
                  <td className="px-4 py-2">{d.id}</td>
                  <td className="px-4 py-2">{d.name}</td>
                  <td className="px-4 py-2">{d.email}</td>
                  <td className="px-4 py-2">{d.phone}</td>
                  <td className="px-4 py-2 space-x-2">
                    <Link
                      to={`/read/${d.id}`}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded cursor-pointer"
                    >
                      Read
                    </Link>
                    <Link
                      to={`/update/${d.id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded cursor-pointer"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => onDelete(d.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-3 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SearchBar;
