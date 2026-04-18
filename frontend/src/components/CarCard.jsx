import React from 'react'

function CarCard({ icon, name, description, price }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
      <div className="bg-gray-100 h-48 flex items-center justify-center text-6xl">
        {icon}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold">{name}</h3>
        <p className="text-gray-600 mt-2">{description}</p>
        <p className="text-2xl font-bold text-red-600 mt-4">${price}/day</p>
        <button className="w-full mt-4 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
          Rent Now
        </button>
      </div>
    </div>
  )
}

export default CarCard
