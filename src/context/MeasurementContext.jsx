import { createContext, useContext, useState } from 'react'

const MeasurementContext = createContext(null)

const initialMeasurements = [
  { id: 1, date: '2025-01-05', weight: 78.2, bodyFat: 18.5 },
  { id: 2, date: '2025-01-19', weight: 77.6, bodyFat: 18.0 },
  { id: 3, date: '2025-02-02', weight: 77.0, bodyFat: 17.4 },
]

export function MeasurementProvider({ children }) {
  const [measurements, setMeasurements] = useState(initialMeasurements)

  function addMeasurement(entry) {
    setMeasurements((prev) => [...prev, { ...entry, id: Date.now() }])
  }

  return (
    <MeasurementContext.Provider value={{ measurements, addMeasurement }}>
      {children}
    </MeasurementContext.Provider>
  )
}

export function useMeasurements() {
  return useContext(MeasurementContext)
}
