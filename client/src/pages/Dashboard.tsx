import { useQuery } from '@tanstack/react-query'
import { getApplications, getStats } from '../api/applications'
import { Link } from 'react-router-dom'

function Dashboard() {
  const { data: applications, isLoading } = useQuery({
    queryKey: ['applications'],
    queryFn: getApplications
  })

  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: getStats
  })

  if (isLoading) return <p>Loading...</p>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Dashboard</h2>
        <Link to="/add" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Add Application
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats?.applicationsPerStatus.map((stat) => (
          <div key={stat.status} className="bg-white p-4 rounded shadow">
            <p className="text-gray-500 text-sm">{stat.status}</p>
            <p className="text-2xl font-bold">{stat._count.status}</p>
          </div>
        ))}
      </div>

      {/* Application List */}
      <div className="bg-white rounded shadow">
        {applications?.map((app) => (
          <Link to={`/application/${app.id}`} key={app.id} className="block p-4 border-b hover:bg-gray-50">
            <div className="flex justify-between">
              <div>
                <p className="font-bold">{app.jobTitle}</p>
                <p className="text-gray-500">{app.companyName}</p>
              </div>
              <span className="text-sm font-medium">{app.status}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard