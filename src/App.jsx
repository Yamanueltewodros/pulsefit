import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Workouts from './pages/Workouts.jsx'
import WorkoutDetail from './pages/WorkoutDetail.jsx'
import ExerciseLibrary from './pages/ExerciseLibrary.jsx'
import Progress from './pages/Progress.jsx'
import Templates from './pages/Templates.jsx'
import Nutrition from './pages/Nutrition.jsx'
import ClientPlans from './pages/ClientPlans.jsx'
import Goals from './pages/Goals.jsx'
import Calendar from './pages/Calendar.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/workouts" element={<Workouts />} />
                <Route path="/workouts/:id" element={<WorkoutDetail />} />
                <Route path="/exercises" element={<ExerciseLibrary />} />
                <Route path="/progress" element={<Progress />} />
                <Route path="/templates" element={<Templates />} />
                <Route path="/nutrition" element={<Nutrition />} />
                <Route path="/client-plans" element={<ClientPlans />} />
                <Route path="/goals" element={<Goals />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
