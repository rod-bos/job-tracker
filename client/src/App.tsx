import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Dashboard from './pages/Dashboard'
import AddApplication from './pages/AddApplication'
import ApplicationDetail from './pages/ApplicationDetail'
import EditApplication from './pages/EditApplication'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-100">
          <nav className="bg-white shadow p-4">
            <h1 className="text-2xl font-bold text-blue-600">Job Tracker</h1>
          </nav>
          <main className="max-w-6xl mx-auto p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add" element={<AddApplication />} />
              <Route path="/edit/:id" element={<EditApplication />} />
              <Route path="/application/:id" element={<ApplicationDetail />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App