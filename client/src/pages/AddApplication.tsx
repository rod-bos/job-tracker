import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { createApplication } from '../api/applications'
import ApplicationForm from '../components/ApplicationForm'
import type { CreateApplicationInput } from '../types'

function AddApplication() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (data: CreateApplicationInput) => createApplication(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] })
      navigate('/')
    }
  })

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Add Application</h2>
      <ApplicationForm onSubmit={(data) => mutation.mutate(data)} />
    </div>
  )
}

export default AddApplication