import { useState } from 'react'
import type { CreateApplicationInput, Status } from '../types'

const statuses: Status[] = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED']

type Props = {
  initialData?: CreateApplicationInput
  onSubmit: (data: CreateApplicationInput) => void
}

function ApplicationForm({ initialData, onSubmit }: Props) {
  const [formData, setFormData] = useState<CreateApplicationInput>({
    jobTitle: initialData?.jobTitle || '',
    companyName: initialData?.companyName || '',
    status: initialData?.status || 'APPLIED',
    jobUrl: initialData?.jobUrl || '',
    notes: initialData?.notes || ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Job Title *</label>
        <input
          name="jobTitle"
          value={formData.jobTitle}
          onChange={handleChange}
          required
          className="w-full border rounded p-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Company *</label>
        <input
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          required
          className="w-full border rounded p-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border rounded p-2"
        >
          {statuses.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Job URL</label>
        <input
          name="jobUrl"
          value={formData.jobUrl}
          onChange={handleChange}
          className="w-full border rounded p-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={4}
          className="w-full border rounded p-2"
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
        Save
      </button>
    </form>
  )
}

export default ApplicationForm