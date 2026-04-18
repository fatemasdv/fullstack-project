import { useState, useEffect } from 'react'

function SubmissionsPage() {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchSubmissions()
  }, [])

  const fetchSubmissions = async () => {
    try {
      const res = await fetch('/api/contacts')
      const data = await res.json()
      if (data.success) {
        setSubmissions(data.data)
      } else {
        setError('Failed to load submissions')
      }
    } catch (err) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-50 py-12 text-center"><p>Loading submissions...</p></div>
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Contact Submissions</h1>
          <p className="text-gray-600">All messages received from the contact form</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {error ? (
            <div className="p-8 text-center text-red-600">{error}</div>
          ) : submissions.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No submissions yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr><th className="px-6 py-3 text-left">ID</th><th className="px-6 py-3 text-left">Name</th><th className="px-6 py-3 text-left">Email</th><th className="px-6 py-3 text-left">Booking Date</th><th className="px-6 py-3 text-left">Submitted</th></tr>
                </thead>
                <tbody className="divide-y">
                  {submissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{sub.id}</td>
                      <td className="px-6 py-4 font-medium">{sub.name}</td>
                      <td className="px-6 py-4">{sub.email}</td>
                      <td className="px-6 py-4">{new Date(sub.booking_date).toLocaleDateString()}</td>
                      <td className="px-6 py-4">{new Date(sub.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SubmissionsPage
