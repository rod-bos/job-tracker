import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getApplicationById, deleteApplication } from '../api/applications'

function ApplicationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: application, isLoading } = useQuery({
    queryKey: ['application', id],
    queryFn: () => getApplicationById(Number(id))
  })

  const deleteMutation = useMutation({
    mutationFn: () => deleteApplication(Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] })
      navigate('/')
    }
  })

  if (isLoading) return <p>Loading...</p>
  if (!application) return <p>Application not found</p>

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold">{application.jobTitle}</h2>
          <p className="text-gray-500 text-lg">{application.companyName}</p>
        </div>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-medium">
          {application.status}
        </span>
      </div>

      {application.jobUrl && (
        <p className="mb-2">
          <span className="font-medium">URL: </span>
          <a href={application.jobUrl} target="_blank" className="text-blue-500 hover:underline">
            {application.jobUrl}
          </a>
        </p>
      )}

      {application.notes && (
        <div className="mb-4">
          <span className="font-medium">Notes:</span>
          <p className="text-gray-600 mt-1">{application.notes}</p>
        </div>
      )}

      <p className="text-sm text-gray-400 mb-6">
        Applied: {new Date(application.createdAt).toLocaleDateString()}
      </p>

      <div className="flex gap-3">
        <Link to={`/edit/${application.id}`} className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
          Edit
        </Link>
        <button
          onClick={() => deleteMutation.mutate()}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Delete
        </button>
        <Link to="/" className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
          Back
        </Link>
      </div>
    </div>
  )
}

export default ApplicationDetail