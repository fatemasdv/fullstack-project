const cars = [
  { id: 1, icon: "🚗", name: "Tesla Model 3", description: "Electric, Autopilot, Premium Sound", price: 89 },
  { id: 2, icon: "🚙", name: "BMW X5", description: "Luxury SUV, Leather Seats", price: 120 },
  { id: 3, icon: "🏎️", name: "Mercedes C-Class", description: "Elegant, Powerful, Comfortable", price: 99 },
  { id: 4, icon: "🚐", name: "Ford Mustang", description: "Classic American Muscle", price: 110 },
  { id: 5, icon: "🚕", name: "Audi A6", description: "Executive sedan, Quattro AWD", price: 95 },
  { id: 6, icon: "🚓", name: "Porsche Cayenne", description: "Sporty SUV, Premium Performance", price: 150 }
]

function CarList() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">Our Premium Fleet</h2>
        <p className="text-center text-gray-600 mb-12">Choose from our wide selection</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map(car => (
            <div key={car.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
              <div className="bg-gray-100 h-48 flex items-center justify-center text-6xl">
                {car.icon}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{car.name}</h3>
                <p className="text-gray-600 mt-2">{car.description}</p>
                <p className="text-2xl font-bold text-red-600 mt-4">${car.price}/day</p>
                <button className="w-full mt-4 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
                  Rent Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CarList
