import RequireRole from '../components/RequireRole.jsx'

function ClientPlans() {
  return (
    <RequireRole role="trainer">
      <div>
        <h1>Client Plans</h1>
        <p>Assign workout templates and track client progress here.</p>
      </div>
    </RequireRole>
  )
}

export default ClientPlans
