export type Status = 'APPLIED' | 'INTERVIEW' | 'OFFER' | 'REJECTED'


export type Application = {

  id:         number
  jobTitle:    string
  companyName: string
  status:      Status
  jobUrl?:      string
  notes?:       string
  createdAt:   string
  updatedAt:   string
    
}

export type CreateApplicationInput = {
  jobTitle: string
  companyName: string
  status: Status
  jobUrl?: string
  notes?: string
}

export type StatsResponse = {
  applications: Application[]
  applicationsPerStatus: {
    status: Status
    _count: { status: number }
  }[]
}