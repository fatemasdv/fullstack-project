import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <span className="text-3xl">🚗</span>
            <span className="text-xl font-bold">CarRent</span>
          </Link>
          <nav className="flex gap-6">
            <Link to="/" className="hover:text-red-400">Home</Link>
            <Link to="/contact" className="hover:text-red-400">Contact</Link>
            <Link to="/submissions" className="hover:text-red-400">Submissions</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
