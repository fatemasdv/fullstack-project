import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import CarList from './components/CarList'
import Footer from './components/Footer'
import ContactPage from './pages/ContactPage'
import SubmissionsPage from './pages/SubmissionsPage'

function HomePage() {
  return (
    <>
      <Hero />
      <CarList />
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <nav className="bg-gray-800 text-white py-2">
          <div className="container mx-auto px-6 flex justify-center gap-8">
            <Link to="/" className="hover:text-red-400">Home</Link>
            <Link to="/contact" className="hover:text-red-400">Contact</Link>
            <Link to="/submissions" className="hover:text-red-400">Submissions</Link>
          </div>
        </nav>
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/submissions" element={<SubmissionsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
