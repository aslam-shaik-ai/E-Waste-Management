import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  getAllCollections,
  getAllTechnicians,
  assignTechnician,
} from "../../services/collectionService"

export default function AdminDashboard() {
  const [collections, setCollections] = useState([])
  const [technicians, setTechnicians] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [stats, setStats] = useState({
    requested: 0,
    assigned: 0,
    picked: 0,
    completed: 0,
    total: 0
  })
  const navigate = useNavigate()

  // 👇 per-row state (THIS WAS YOUR BIGGEST BUG)
  const [selectedTechnician, setSelectedTechnician] = useState({})
  const [preferredSlot, setPreferredSlot] = useState({})

  useEffect(() => {
    const fetchData = async () => {
      try {
        const collectionsData = await getAllCollections()
        const techniciansData = await getAllTechnicians()
        setCollections(collectionsData)
        setTechnicians(techniciansData)
        
        // Calculate stats
        const requested = collectionsData.filter(c => c.status === 'requested').length
        const assigned = collectionsData.filter(c => c.status === 'assigned').length
        const picked = collectionsData.filter(c => c.status === 'picked').length
        const completed = collectionsData.filter(c => c.status === 'completed').length
        
        setStats({
          requested,
          assigned,
          picked,
          completed,
          total: collectionsData.length
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    localStorage.removeItem("userId")
    localStorage.removeItem("userName")
    navigate("/")
  }

  const handleAssign = async (collectionId) => {
    if (!selectedTechnician[collectionId] || !preferredSlot[collectionId]) {
      alert("Select technician and preferred slot")
      return
    }

    try {
      await assignTechnician(collectionId, {
        technicianId: selectedTechnician[collectionId],
        preferredSlot: preferredSlot[collectionId], // STRING (YYYY-MM-DD)
      })

      // optimistic update
      setCollections((prev) =>
        prev.map((c) =>
          c._id === collectionId
            ? {
                ...c,
                status: "assigned",
                assignedTo: selectedTechnician[collectionId],
                preferredSlot: preferredSlot[collectionId],
              }
            : c
        )
      )
      
      // Update stats
      setStats(prev => ({
        ...prev,
        requested: prev.requested - 1,
        assigned: prev.assigned + 1
      }))
    } catch (err) {
      console.error("ASSIGN ERROR:", err)
      alert("Assignment failed")
    }
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'requested': return 'from-yellow-400 to-orange-500'
      case 'assigned': return 'from-blue-400 to-cyan-500'
      case 'picked': return 'from-purple-400 to-indigo-500'
      case 'completed': return 'from-green-400 to-emerald-500'
      default: return 'from-gray-400 to-slate-500'
    }
  }

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'requested':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'assigned':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        )
      case 'picked':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )
      case 'completed':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      default:
        return null
    }
  }

  // Simple pie chart component using CSS
  const PieChart = ({ data, title }) => {
    const total = data.reduce((sum, item) => sum + item.value, 0)
    let cumulativePercentage = 0
    
    return (
      <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6">
        <h3 className="text-white font-semibold text-lg mb-4 text-center">{title}</h3>
        <div className="relative w-48 h-48 mx-auto">
          <div className="w-full h-full rounded-full relative overflow-hidden" style={{
            background: `conic-gradient(${data.map(item => {
              const percentage = (item.value / total) * 100
              const startPercentage = cumulativePercentage
              cumulativePercentage += percentage
              return `${item.color} ${startPercentage}% ${cumulativePercentage}%`
            }).join(', ')})`
          }}>
            <div className="absolute inset-4 bg-slate-800 rounded-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{total}</div>
                <div className="text-xs text-slate-400">Total</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-slate-300 text-sm">{item.label}</span>
              </div>
              <span className="text-white font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-purple-400 border-b-transparent rounded-full animate-spin animate-reverse"></div>
          <p className="mt-6 text-indigo-300 font-medium animate-pulse">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 flex items-center justify-center">
        <div className="bg-red-500/10 backdrop-blur-lg border border-red-500/20 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-red-400 font-medium">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 p-8">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent mb-2 drop-shadow-lg">
                Admin Dashboard
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-indigo-300 to-purple-400 rounded-full shadow-lg shadow-indigo-300/50"></div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="group relative px-8 py-4 bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl text-white font-semibold shadow-lg hover:shadow-red-500/25 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Logout</span>
              </div>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
          <div className="bg-slate-800/80 backdrop-blur-lg border border-yellow-500/30 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Requested</p>
                <p className="text-2xl font-bold text-yellow-400">{stats.requested}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-lg border border-blue-500/30 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Assigned</p>
                <p className="text-2xl font-bold text-blue-400">{stats.assigned}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-lg border border-purple-500/30 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">In Progress</p>
                <p className="text-2xl font-bold text-purple-400">{stats.picked}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-lg border border-green-500/30 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Completed</p>
                <p className="text-2xl font-bold text-green-400">{stats.completed}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-lg border border-cyan-500/30 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Total</p>
                <p className="text-2xl font-bold text-cyan-400">{stats.total}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <PieChart 
            title="Collection Status Distribution"
            data={[
              { label: 'Requested', value: stats.requested, color: '#f59e0b' },
              { label: 'Assigned', value: stats.assigned, color: '#3b82f6' },
              { label: 'In Progress', value: stats.picked, color: '#8b5cf6' },
              { label: 'Completed', value: stats.completed, color: '#10b981' }
            ]}
          />
          
          <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6">
            <h3 className="text-white font-semibold text-lg mb-4 text-center">Technician Workload</h3>
            <div className="space-y-4">
              {technicians.map((tech, index) => {
                const assignedCount = collections.filter(c => c.assignedTo === tech._id).length
                const maxAssigned = Math.max(...technicians.map(t => 
                  collections.filter(c => c.assignedTo === t._id).length
                ), 1)
                const percentage = (assignedCount / maxAssigned) * 100
                
                return (
                  <div key={tech._id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300 font-medium">{tech.name}</span>
                      <span className="text-white font-bold">{assignedCount}</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
              {technicians.length === 0 && (
                <p className="text-slate-400 text-center py-8">No technicians available</p>
              )}
            </div>
          </div>
        </div>

        {/* Collections Table */}
        <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-slate-700/50">
            <h2 className="text-2xl font-bold text-white mb-2">All Collections</h2>
            <p className="text-slate-400">Manage and assign collections to technicians</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50">
                <tr>
                  <th className="p-4 text-left text-slate-300 font-semibold border-b border-slate-700/50">User</th>
                  <th className="p-4 text-left text-slate-300 font-semibold border-b border-slate-700/50">Phone</th>
                  <th className="p-4 text-left text-slate-300 font-semibold border-b border-slate-700/50">Address</th>
                  <th className="p-4 text-left text-slate-300 font-semibold border-b border-slate-700/50">Status</th>
                  <th className="p-4 text-left text-slate-300 font-semibold border-b border-slate-700/50">Assigned To</th>
                  <th className="p-4 text-left text-slate-300 font-semibold border-b border-slate-700/50">Created At</th>
                  <th className="p-4 text-left text-slate-300 font-semibold border-b border-slate-700/50">Action</th>
                </tr>
              </thead>

              <tbody>
                {collections.map((c, index) => (
                  <tr 
                    key={c._id} 
                    className="hover:bg-slate-700/30 transition-colors duration-200 border-b border-slate-700/30"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {c.requesterName?.charAt(0)?.toUpperCase() || 'U'}
                          </span>
                        </div>
                        <div>
                          <p className="text-white font-medium">{c.requesterName}</p>
                          <p className="text-slate-400 text-sm">#{c._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-white font-mono">{c.requesterPhone}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-white max-w-xs truncate">{c.address}</p>
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${getStatusColor(c.status)} text-white`}>
                        {getStatusIcon(c.status)}
                        <span>{c.status?.toUpperCase()}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-white">{c.assignedTo ? 
                        technicians.find(t => t._id === c.assignedTo)?.name || c.assignedTo 
                        : "-"}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-slate-300 font-mono text-sm">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </p>
                    </td>

                    <td className="p-4">
                      {c.status === "requested" && (
                        <div className="flex flex-col space-y-2 min-w-max">
                          <select
                            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            value={selectedTechnician[c._id] || ""}
                            onChange={(e) =>
                              setSelectedTechnician((prev) => ({
                                ...prev,
                                [c._id]: e.target.value,
                              }))
                            }
                          >
                            <option value="">Select Technician</option>
                            {technicians.map((t) => (
                              <option key={t._id} value={t._id}>
                                {t.name}
                              </option>
                            ))}
                          </select>

                          <input
                            type="date"
                            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            value={preferredSlot[c._id] || ""}
                            onChange={(e) =>
                              setPreferredSlot((prev) => ({
                                ...prev,
                                [c._id]: e.target.value,
                              }))
                            }
                          />

                          <button
                            onClick={() => handleAssign(c._id)}
                            className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg text-white font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/25 text-sm"
                          >
                            Assign
                          </button>
                        </div>
                      )}
                      {c.status !== "requested" && (
                        <div className="text-slate-400 text-sm">
                          {c.status === "assigned" && "Assigned"}
                          {c.status === "picked" && "In Progress"}
                          {c.status === "completed" && "Completed"}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {collections.length === 0 && (
              <div className="text-center py-20">
                <div className="w-24 h-24 mx-auto mb-6 bg-slate-700/50 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <p className="text-slate-400 text-lg">No collections found</p>
                <p className="text-slate-500 mt-2">Collections will appear here when users create them</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
