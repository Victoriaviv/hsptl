import { useState } from 'react'

export default function Consultations() {
  const [consultations] = useState([])
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Consultations</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium"
        >
          {showForm ? 'Cancel' : '+ New Consultation'}
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Create Consultation</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type</label>
              <select className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground">
                <option>General Checkup</option>
                <option>Follow-up</option>
                <option>Emergency</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description</label>
              <textarea className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground" rows="4" placeholder="Describe your concerns..."></textarea>
            </div>
            <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition-opacity font-medium">
              Submit
            </button>
          </form>
        </div>
      )}

      {consultations.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <p className="text-muted-foreground">No consultations yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {consultations.map((consultation) => (
            <div key={consultation.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-foreground">{consultation.type}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{consultation.date}</p>
                </div>
                <span className="px-3 py-1 bg-accent bg-opacity-10 text-accent rounded-full text-sm font-medium">
                  {consultation.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
