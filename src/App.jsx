// import React from "react";
// import { useNavigate } from "react-router-dom";
// import users_icon from "../assets/users_icon.svg";
// import fuel_icon from "../assets/fuel_icon.svg";
// import car_icon from "../assets/car_icon.svg";
// import location_icon from "../assets/location_icon.svg";

// const CarCard = ({ car }) => {
//   const navigate = useNavigate();

//   return (
//     <div
//       className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer"
//       onClick={() => navigate(`/car-details/${car._id}`)}
//     >
//       <img
//         src={car.image}
//         alt={car.model}
//         className="w-full h-40 object-cover"
//       />

//       <div className="p-4">
//         <h3 className="text-lg font-semibold">
//           {car.brand} {car.model}
//         </h3>
//         <p className="text-sm text-gray-500">
//           {car.category} • {car.year}
//         </p>

//         <div className="flex justify-between text-sm text-gray-600 mt-3">
//           <div className="flex items-center gap-1">
//             <img src={users_icon} alt="" className="h-4" />
//             <span>{car.seating_capacity}</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <img src={fuel_icon} alt="" className="h-4" />
//             <span>{car.fuel_type}</span>
//           </div>
//         </div>

//         <div className="flex justify-between text-sm text-gray-600 mt-2">
//           <div className="flex items-center gap-1">
//             <img src={car_icon} alt="" className="h-4" />
//             <span>{car.transmission}</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <img src={location_icon} alt="" className="h-4" />
//             <span>{car.location}</span>
//           </div>
//         </div>

//         <div className="mt-4 flex justify-between items-center">
//           <span className="text-blue-600 font-semibold">${car.pricePerDay}/day</span>
//           {car.isAvaliable && (
//             <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">
//               Available
//             </span>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CarCard;
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Create from './components/Create'
import Update from './components/Update'
import Read from './components/Read'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/create' element={<Create/>}/>
          <Route path='/update/:id' element={<Update/>}/>
          <Route path='/read/:id' element={<Read/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App