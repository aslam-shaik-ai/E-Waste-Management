import { useEffect, useState } from "react"
import { getMyCollections } from "../../services/collectionService"
import { getAllItems } from "../../services/itemService"
import { Link, useNavigate } from "react-router-dom"

export default function UserDashboard() {
  const [collections, setCollections] = useState([])
  const [items, setItems] = useState([])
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

  const handleLogout = () => {
    // Clear all stored user data
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    localStorage.removeItem("userId")
    localStorage.removeItem("userName")
    
    // Redirect to login page
    navigate("/")
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [collectionsData, itemsData] = await Promise.all([
          getMyCollections(),
          getAllItems()
        ])
        setCollections(collectionsData)
        setItems(Array.isArray(itemsData) ? itemsData : [])
        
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

  const getItemName = (itemId) => {
    const item = items.find(item => item._id === itemId)
    if (item && item.brand && item.model) {
      return `${item.brand} ${item.model}`
    }
    return itemId // fallback to ID if item not found
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'requested': return 'from-yellow-400 to-orange-500'
      case 'assigned': return 'from-blue-400 to-cyan-500'
      case 'picked': return 'from-purple-400 to-indigo-500'
      case 'completed': return 'from-green-400 to-emerald-500'
      case 'cancelled': return 'from-red-400 to-pink-500'
      default: return 'from-gray-400 to-slate-500'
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
            <p className="text-slate-400">No data available</p>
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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-purple-400 border-b-transparent rounded-full animate-spin animate-reverse"></div>
          <p className="mt-6 text-cyan-300 font-medium animate-pulse">Loading your collections...</p>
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 p-8">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent mb-2 drop-shadow-lg">
                My Collections
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-cyan-300 to-blue-400 rounded-full shadow-lg shadow-cyan-300/50"></div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link 
                to="/user/create-collection" 
                className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl text-white font-semibold shadow-lg hover:shadow-green-500/25 transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Create Collection</span>
                </div>
              </Link>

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
            title="My Collection Status"
            data={[
              { label: 'Requested', value: stats.requested, color: '#f59e0b' },
              { label: 'Assigned', value: stats.assigned, color: '#3b82f6' },
              { label: 'In Progress', value: stats.picked, color: '#8b5cf6' },
              { label: 'Completed', value: stats.completed, color: '#10b981' }
            ]}
          />
          
          <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6">
            <h3 className="text-white font-semibold text-lg mb-4 text-center">Collection Timeline</h3>
            <div className="space-y-4">
              {collections.slice(0, 5).map((collection, index) => {
                const createdDate = new Date(collection.createdAt)
                const daysSinceCreated = Math.floor((new Date() - createdDate) / (1000 * 60 * 60 * 24))
                
                return (
                  <div key={collection._id} className="flex items-center space-x-4 p-3 bg-slate-700/30 rounded-xl">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getStatusColor(collection.status)}`}></div>
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm">#{collection._id.slice(-6)}</p>
                      <p className="text-slate-400 text-xs">{daysSinceCreated} days ago</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getStatusColor(collection.status)} text-white`}>
                      {collection.status}
                    </div>
                  </div>
                )
              })}
              {collections.length === 0 && (
                <p className="text-slate-400 text-center py-8">No collections yet</p>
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
            <p className="text-slate-400 text-lg">No collections found</p>
            <p className="text-slate-500 mt-2">Create your first collection to get started</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, index) => (
              <div
                key={c._id}
                className="group relative bg-slate-800/30 backdrop-blur-lg border border-slate-700/50 rounded-3xl p-6 hover:bg-slate-800/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Holographic border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                
                <div className="relative z-10">
                  {/* Status Badge */}
                  <div className="flex justify-between items-start mb-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getStatusColor(c.status)} text-white shadow-lg`}>
                      {c.status}
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      #{c._id.slice(-6)}
                    </div>
                  </div>

                  {/* Collection Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
                      <div>
                        <p className="text-slate-400 text-sm">Item</p>
                        <p className="text-white font-medium">
                          {getItemName(c.items)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 animate-pulse"></div>
                      <div>
                        <p className="text-slate-400 text-sm">Address</p>
                        <p className="text-white">{c.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 animate-pulse"></div>
                      <div>
                        <p className="text-slate-400 text-sm">Preferred Slot</p>
                        <p className="text-white">{c.preferredSlot || "N/A"}</p>
                      </div>
                    </div>

                    {c.pickupAt && (
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 animate-pulse"></div>
                        <div>
                          <p className="text-slate-400 text-sm">Picked At</p>
                          <p className="text-white font-mono text-sm">{new Date(c.pickupAt).toLocaleString()}</p>
                        </div>
                      </div>
                    )}

                    {c.completedAt && (
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 animate-pulse"></div>
                        <div>
                          <p className="text-slate-400 text-sm">Completed At</p>
                          <p className="text-white font-mono text-sm">{new Date(c.completedAt).toLocaleString()}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <Link 
                    to={`/collection/${c._id}`} 
                    className="block w-full py-3 px-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl text-center text-blue-300 font-medium hover:from-blue-500/30 hover:to-purple-500/30 hover:border-blue-400/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/20"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <span>View Details</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
