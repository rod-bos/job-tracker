import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getApplicationById, updateApplication } from '../api/applications'
import ApplicationForm from '../components/ApplicationForm'
import type { CreateApplicationInput } from '../types'

function EditApplication() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: application, isLoading } = useQuery({
    queryKey: ['application', id],
    queryFn: () => getApplicationById(Number(id))
  })

  const mutation = useMutation({
    mutationFn: (data: CreateApplicationInput) => updateApplication(Number(id), data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] })
      navigate('/')
    }
  })

  if (isLoading) return <p>Loading...</p>
  if (!application) return <p>Application not found</p>

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Edit Application</h2>
      <ApplicationForm
        initialData={application}
        onSubmit={(data) => mutation.mutate(data)}
      />
    </div>
  )
}

export default EditApplication