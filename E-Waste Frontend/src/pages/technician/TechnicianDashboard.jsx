import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  getAssignedCollections,
  pickCollection,
  completeCollection,
} from "../../services/collectionService"

export default function TechnicianDashboard() {
  const [collections, setCollections] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [stats, setStats] = useState({
    assigned: 0,
    picked: 0,
    completed: 0,
    total: 0,
    todayPickups: 0,
    weeklyCompleted: 0
  })
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAssignedCollections()
        setCollections(data)
        
        // Calculate stats
        const assigned = data.filter(c => c.status === 'assigned').length
        const picked = data.filter(c => c.status === 'picked').length
        const completed = data.filter(c => c.status === 'completed').length
        
        // Calculate today's pickups
        const today = new Date().toDateString()
        const todayPickups = data.filter(c => 
          c.pickupAt && new Date(c.pickupAt).toDateString() === today
        ).length
        
        // Calculate weekly completed
        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)
        const weeklyCompleted = data.filter(c => 
          c.completedAt && new Date(c.completedAt) >= weekAgo
        ).length
        
        setStats({
          assigned,
          picked,
          completed,
          total: data.length,
          todayPickups,
          weeklyCompleted
        })
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load collections")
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

  const handlePick = async (id) => {
    try {
      await pickCollection(id)
      setCollections((prev) =>
        prev.map((c) =>
          c._id === id ? { ...c, status: "picked", pickupAt: new Date().toISOString() } : c
        )
      )
      
      // Update stats
      setStats(prev => ({
        ...prev,
        assigned: prev.assigned - 1,
        picked: prev.picked + 1,
        todayPickups: prev.todayPickups + 1
      }))
    } catch (err) {
      alert("Pick failed")
      console.error(err)
    }
  }

  const handleComplete = async (id) => {
    try {
      await completeCollection(id)
      setCollections((prev) =>
        prev.map((c) =>
          c._id === id ? { ...c, status: "completed", completedAt: new Date().toISOString() } : c
        )
      )
      
      // Update stats
      setStats(prev => ({
        ...prev,
        picked: prev.picked - 1,
        completed: prev.completed + 1,
        weeklyCompleted: prev.weeklyCompleted + 1
      }))
    } catch (err) {
      alert("Complete failed")
      console.error(err)
    }
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'assigned': return 'from-blue-400 to-cyan-500'
      case 'picked': return 'from-purple-400 to-indigo-500'
      case 'completed': return 'from-green-400 to-emerald-500'
      default: return 'from-gray-400 to-slate-500'
    }
  }

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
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
    if (total === 0) {
      return (
        <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6">
          <h3 className="text-white font-semibold text-lg mb-4 text-center">{title}</h3>
          <div className="text-center py-8">
            <div className="w-24 h-24 mx-auto mb-4 bg-slate-700/50 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <p className="text-slate-400">No assignments yet</p>
          </div>
        </div>
      )
    }
    
    let cumulativePercentage = 0
    
    return (
      <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6">
        <h3 className="text-white font-semibold text-lg mb-4 text-center">{title}</h3>
        <div className="relative w-48 h-48 mx-auto">
          <div className="w-full h-full rounded-full relative overflow-hidden" style={{
            background: `conic-gradient(${data.filter(item => item.value > 0).map(item => {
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
          {data.filter(item => item.value > 0).map((item, index) => (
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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-purple-400 border-b-transparent rounded-full animate-spin animate-reverse"></div>
          <p className="mt-6 text-blue-300 font-medium animate-pulse">Loading your assignments...</p>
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 p-8">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-300 via-cyan-300 to-purple-300 bg-clip-text text-transparent mb-2 drop-shadow-lg">
                Technician Dashboard
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-blue-300 to-cyan-400 rounded-full shadow-lg shadow-blue-300/50"></div>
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
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-12">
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

          <div className="bg-slate-800/80 backdrop-blur-lg border border-orange-500/30 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Today's Pickups</p>
                <p className="text-2xl font-bold text-orange-400">{stats.todayPickups}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-lg border border-emerald-500/30 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-300 hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">This Week</p>
                <p className="text-2xl font-bold text-emerald-400">{stats.weeklyCompleted}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <PieChart 
            title="My Assignment Status"
            data={[
              { label: 'Assigned', value: stats.assigned, color: '#3b82f6' },
              { label: 'In Progress', value: stats.picked, color: '#8b5cf6' },
              { label: 'Completed', value: stats.completed, color: '#10b981' }
            ]}
          />
          
          <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6">
            <h3 className="text-white font-semibold text-lg mb-4 text-center">Recent Activity</h3>
            <div className="space-y-4">
              {collections.slice(0, 5).map((collection, index) => {
                const getActivityInfo = (c) => {
                  if (c.completedAt) {
                    return {
                      action: 'Completed',
                      time: new Date(c.completedAt),
                      color: 'from-green-400 to-emerald-500',
                      icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )
                    }
                  } else if (c.pickupAt) {
                    return {
                      action: 'Picked up',
                      time: new Date(c.pickupAt),
                      color: 'from-purple-400 to-indigo-500',
                      icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      )
                    }
                  } else {
                    return {
                      action: 'Assigned',
                      time: new Date(c.createdAt),
                      color: 'from-blue-400 to-cyan-500',
                      icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      )
                    }
                  }
                }
                
                const activity = getActivityInfo(collection)
                const timeAgo = Math.floor((new Date() - activity.time) / (1000 * 60 * 60))
                
                return (
                  <div key={collection._id} className="flex items-center space-x-4 p-3 bg-slate-700/30 rounded-xl">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${activity.color} flex items-center justify-center text-white`}>
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm">{activity.action} #{collection._id.slice(-6)}</p>
                      <p className="text-slate-400 text-xs">{timeAgo}h ago</p>
                    </div>
                    <div className="text-slate-400 text-xs">
                      {collection.requesterName}
                    </div>
                  </div>
                )
              })}
              {collections.length === 0 && (
                <p className="text-slate-400 text-center py-8">No recent activity</p>
              )}
            </div>
          </div>
        </div>

        {/* Collections Grid */}
        {collections.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 bg-slate-800/50 backdrop-blur-lg rounded-full flex items-center justify-center border border-slate-700/50">
              <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <p className="text-slate-400 text-lg">No collections assigned</p>
            <p className="text-slate-500 mt-2">Check back later for new assignments</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, index) => (
              <div
                key={c._id}
                className="group relative bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6 hover:bg-slate-800/90 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Status Badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${getStatusColor(c.status)} text-white shadow-lg flex items-center space-x-2`}>
                    {getStatusIcon(c.status)}
                    <span>{c.status?.toUpperCase()}</span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono">
                    #{c._id.slice(-6)}
                  </div>
                </div>

                {/* Collection Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-blue-400 rounded-full mt-2 animate-pulse shadow-lg shadow-blue-400/50"></div>
                    <div>
                      <p className="text-slate-300 text-sm font-medium">Requester</p>
                      <p className="text-white font-semibold text-lg">{c.requesterName}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 animate-pulse shadow-lg shadow-purple-400/50"></div>
                    <div>
                      <p className="text-slate-300 text-sm font-medium">Phone</p>
                      <p className="text-white font-mono">{c.requesterPhone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full mt-2 animate-pulse shadow-lg shadow-green-400/50"></div>
                    <div>
                      <p className="text-slate-300 text-sm font-medium">Address</p>
                      <p className="text-white">{c.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse shadow-lg shadow-cyan-400/50"></div>
                    <div>
                      <p className="text-slate-300 text-sm font-medium">Preferred Slot</p>
                      <p className="text-white">{c.preferredSlot || "N/A"}</p>
                    </div>
                  </div>

                  {c.pickupAt && (
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-yellow-400 rounded-full mt-2 animate-pulse shadow-lg shadow-yellow-400/50"></div>
                      <div>
                        <p className="text-slate-300 text-sm font-medium">Picked At</p>
                        <p className="text-white font-mono text-sm">{new Date(c.pickupAt).toLocaleString()}</p>
                      </div>
                    </div>
                  )}

                  {c.completedAt && (
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-emerald-400 rounded-full mt-2 animate-pulse shadow-lg shadow-emerald-400/50"></div>
                      <div>
                        <p className="text-slate-300 text-sm font-medium">Completed At</p>
                        <p className="text-white font-mono text-sm">{new Date(c.completedAt).toLocaleString()}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  {c.status === "assigned" && (
                    <button
                      onClick={() => handlePick(c._id)}
                      className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl text-white font-semibold hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 flex items-center justify-center space-x-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>Pick Collection</span>
                    </button>
                  )}

                  {c.status === "picked" && (
                    <button
                      onClick={() => handleComplete(c._id)}
                      className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25 flex items-center justify-center space-x-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Mark Complete</span>
                    </button>
                  )}

                  {c.status === "completed" && (
                    <div className="w-full py-3 px-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl text-center">
                      <div className="flex items-center justify-center space-x-2 text-green-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-semibold">Completed</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
