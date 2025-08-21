import './App.css'
import {Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import PlannerPage from './pages/PlannerPage'


function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<PlannerPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
