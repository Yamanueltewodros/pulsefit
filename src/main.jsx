import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { WorkoutProvider } from './context/WorkoutContext.jsx'
import { MeasurementProvider } from './context/MeasurementContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { GoalProvider } from './context/GoalContext.jsx'
import { NutritionProvider } from './context/NutritionContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <GoalProvider>
              <WorkoutProvider>
                <MeasurementProvider>
                  <NutritionProvider>
                    <App />
                  </NutritionProvider>
                </MeasurementProvider>
              </WorkoutProvider>
            </GoalProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
)
