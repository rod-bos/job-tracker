import axios from 'axios'
import type { Application, CreateApplicationInput, StatsResponse } from '../types'

const api = axios.create({
    baseURL: 'http://localhost:3000/api'
})

export const getApplications = async (): Promise<Application[]> => {
    const response = await api.get('/applications')
    return response.data
}

export const getApplicationById = async (id: number): Promise<Application> => {
    const response = await api.get(`/applications/${id}`)
    return response.data
}

export const createApplication = async (data: CreateApplicationInput): Promise<Application> => {
    const response = await api.post('/applications', data)
    return response.data.application
}

export const updateApplication = async (id: number, data: CreateApplicationInput): Promise<Application> => {
    const response = await api.put(`/applications/${id}`, data)
    return response.data
}

export const deleteApplication = async (id: number): Promise<void> => {
    await api.delete(`/applications/${id}`)
}

export const getStats = async (): Promise<StatsResponse> => {
    const response = await api.get('/applications/stats')
    return response.data
}