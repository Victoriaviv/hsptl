import { useState } from 'react'

export default function Labs() {
  const [labs] = useState([])
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Lab Tests</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium"
        >
          {showForm ? 'Cancel' : '+ Request Lab Test'}
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Request Lab Test</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Test Type</label>
              <select className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground">
                <option>Blood Test</option>
                <option>X-Ray</option>
                <option>CT Scan</option>
                <option>Ultrasound</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Reason</label>
              <textarea className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground" rows="4" placeholder="Reason for test..."></textarea>
            </div>
            <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition-opacity font-medium">
              Request Test
            </button>
          </form>
        </div>
      )}

      {labs.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-muted-foreground">No lab tests requested yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {labs.map((lab) => (
            <div key={lab.id} className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold text-foreground">{lab.type}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
