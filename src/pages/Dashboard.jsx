import { useState } from 'react'

export default function Dashboard({ user, setUser }) {
  const [activeTab, setActiveTab] = useState('home')

  const StatCard = ({ icon, value, label, trend, color }) => {
    const bgColors = {
      blue: 'from-blue-50 to-blue-100 border-blue-200',
      green: 'from-green-50 to-green-100 border-green-200',
      purple: 'from-purple-50 to-purple-100 border-purple-200',
      orange: 'from-orange-50 to-orange-100 border-orange-200',
    }
    return (
      <div className={`bg-gradient-to-br ${bgColors[color]} p-6 rounded-xl border-2`}>
        <div className="flex items-start justify-between mb-4">
          <div className="text-4xl">{icon}</div>
          {trend && <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">{trend}</span>}
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
        <div className="text-sm font-medium text-gray-700">{label}</div>
      </div>
    )
  }

  const ActivityCard = ({ type, title, description, status, time }) => {
    const statusColors = {
      completed: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      pending: 'bg-amber-100 text-amber-800 border-amber-300',
      urgent: 'bg-rose-100 text-rose-800 border-rose-300',
    }
    return (
      <div className="bg-white border-l-4 border-primary p-4 rounded-lg hover:shadow-lg transition-all">
        <div className="flex items-start justify-between mb-2">
          <div className="text-2xl">{type}</div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusColors[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
        <p className="text-sm text-gray-600 mb-3">{description}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="p-8 space-y-8">
            {/* Header */}
            <div className="mb-10">
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, {user.name}</h2>
              <p className="text-lg text-gray-600">
                {user.role === 'patient' 
                  ? 'Here\'s your health overview for today'
                  : 'Here\'s your practice overview'}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {user.role === 'patient' ? (
                <>
                  <StatCard icon="📋" value="3" label="Active Consultations" trend="+1 today" color="blue" />
                  <StatCard icon="🧪" value="2" label="Pending Lab Tests" trend="Due soon" color="green" />
                  <StatCard icon="💊" value="5" label="Active Prescriptions" trend="All current" color="purple" />
                  <StatCard icon="⭐" value="4.8" label="Provider Rating" trend="Excellent" color="orange" />
                </>
              ) : (
                <>
                  <StatCard icon="👥" value="24" label="Total Patients" trend="+3 new" color="blue" />
                  <StatCard icon="📋" value="8" label="Today's Consultations" trend="6 completed" color="green" />
                  <StatCard icon="✍️" value="12" label="Prescriptions Issued" trend="This week" color="purple" />
                  <StatCard icon="⏱️" value="2.5h" label="Avg. Consultation" trend="On schedule" color="orange" />
                </>
              )}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Activity - Takes 2 columns */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                    <h3 className="text-xl font-bold text-gray-900">Recent Activity</h3>
                  </div>
                  <div className="p-6 space-y-4">
                    {user.role === 'patient' ? (
                      <>
                        <ActivityCard
                          type="📋"
                          title="Consultation with Dr. Smith"
                          description="General checkup and health assessment"
                          status="completed"
                          time="Today at 10:30 AM"
                        />
                        <ActivityCard
                          type="🧪"
                          title="Lab Results Ready"
                          description="Blood work analysis complete"
                          status="completed"
                          time="Yesterday at 2:15 PM"
                        />
                        <ActivityCard
                          type="💊"
                          title="New Prescription"
                          description="Vitamin D supplement prescribed by Dr. Johnson"
                          status="pending"
                          time="3 days ago"
                        />
                      </>
                    ) : (
                      <>
                        <ActivityCard
                          type="👥"
                          title="Patient: John Doe"
                          description="Initial consultation appointment"
                          status="pending"
                          time="Today at 2:00 PM"
                        />
                        <ActivityCard
                          type="📋"
                          title="Consultation Completed"
                          description="Follow-up with patient Sarah Johnson"
                          status="completed"
                          time="Today at 11:00 AM"
                        />
                        <ActivityCard
                          type="⚠️"
                          title="Urgent Lab Request"
                          description="Patient requires immediate blood work"
                          status="urgent"
                          time="Yesterday at 4:30 PM"
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Actions Sidebar */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-primary to-blue-700 text-white rounded-xl p-6">
                  <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full bg-white text-primary px-4 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                      {user.role === 'patient' ? 'Book Consultation' : 'New Consultation'}
                    </button>
                    <button className="w-full bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 rounded-lg font-medium transition-colors">
                      {user.role === 'patient' ? 'Request Lab' : 'Add Prescription'}
                    </button>
                    <button className="w-full bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 rounded-lg font-medium transition-colors">
                      View Records
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Upcoming</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-sm font-medium text-blue-900">Next Appointment</p>
                      <p className="text-xs text-blue-700 mt-1">Monday, 2:00 PM</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-sm font-medium text-green-900">Lab Results</p>
                      <p className="text-xs text-green-700 mt-1">Wednesday</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'consultations':
        return (
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-900">Consultations</h2>
                <p className="text-gray-600 mt-2">Manage and track your medical consultations</p>
              </div>
              <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-colors shadow-lg">
                + New Consultation
              </button>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 p-16 text-center">
              <p className="text-7xl mb-4">📋</p>
              <p className="text-2xl font-bold text-blue-900">No consultations yet</p>
              <p className="text-blue-700 mt-2">Start by booking a new consultation or waiting for appointments</p>
            </div>
          </div>
        )

      case 'labs':
        return (
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-900">Lab Tests</h2>
                <p className="text-gray-600 mt-2">Track and manage laboratory results</p>
              </div>
              {user.role === 'patient' && (
                <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-colors shadow-lg">
                  + Request Lab Test
                </button>
              )}
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl border-2 border-green-200 p-16 text-center">
              <p className="text-7xl mb-4">🧪</p>
              <p className="text-2xl font-bold text-green-900">No lab tests found</p>
              <p className="text-green-700 mt-2">
                {user.role === 'patient' 
                  ? 'Request a lab test to get started' 
                  : 'No pending lab requests at this time'}
              </p>
            </div>
          </div>
        )

      case 'prescriptions':
        return (
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-900">Prescriptions</h2>
                <p className="text-gray-600 mt-2">View and manage your medications</p>
              </div>
              {user.role === 'doctor' && (
                <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-colors shadow-lg">
                  + Create Prescription
                </button>
              )}
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border-2 border-purple-200 p-16 text-center">
              <p className="text-7xl mb-4">💊</p>
              <p className="text-2xl font-bold text-purple-900">No prescriptions found</p>
              <p className="text-purple-700 mt-2">
                {user.role === 'doctor' 
                  ? 'Create a new prescription for your patients' 
                  : 'Your prescriptions will appear here once issued'}
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-primary to-blue-700">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🏥</div>
            <div>
              <h1 className="text-2xl font-bold text-white">HMS</h1>
              <p className="text-xs text-blue-100">Hospital Management</p>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {[
            { id: 'home', label: 'Home', icon: '🏠' },
            { id: 'consultations', label: 'Consultations', icon: '📋' },
            { id: 'labs', label: 'Lab Tests', icon: '🧪' },
            { id: 'prescriptions', label: 'Prescriptions', icon: '💊' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-primary text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg mr-2">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-gray-200 space-y-4 bg-gray-50">
          <div className="px-4 py-3 bg-white rounded-lg border border-gray-200">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-700 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-600 capitalize font-medium">{user.role}</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => setUser(null)}
            className="w-full bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2 rounded-lg font-medium transition-colors border border-red-200"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gradient-to-br from-gray-50 to-gray-100">
        {renderContent()}
      </main>
    </div>
  )
}
