import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { getCollectionById,} from "../../services/collectionService"
import { getAllTechnicians, assignTechnician } from "../../services/collectionService"
import StatusBadge from "../../components/common/StatusBadge"
import StatusTimeline from "../../components/common/StatusTimeline"

export default function CollectionDetails() {
  const role = localStorage.getItem("role")
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [technicians, setTechnicians] = useState([])
  const [selectedTech, setSelectedTech] = useState("")
  const [assigning, setAssigning] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCollectionById(id)
        setData(res)
      } catch (err) {
        alert("Failed to load collection")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    if (role === "admin") {
      getAllTechnicians().then(setTechnicians).catch(() => alert("Failed to load technicians"))
    }
  }, [id, role])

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

  const handleAssign = async () => {
    if (!selectedTech) return alert("Select technician")

    try {
      setAssigning(true)
      await assignTechnician(id, { technicianId: selectedTech })

      const tech = technicians.find(t => t._id === selectedTech)

      setData(prev => ({
        ...prev,
        assignedTo: tech?.name || tech?._id,
        status: "assigned"
      }))
    } catch {
      alert("Assignment failed")
    } finally {
      setAssigning(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-purple-400 border-b-transparent rounded-full animate-spin animate-reverse"></div>
          <p className="mt-6 text-cyan-300 font-medium animate-pulse">Loading collection details...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 flex items-center justify-center">
        <div className="bg-red-500/10 backdrop-blur-lg border border-red-500/20 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-red-400 font-medium">Collection not found</p>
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

      <div className="relative z-10 p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-6">
              <Link 
                to="/user" 
                className="group flex items-center space-x-2 px-6 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-slate-300 font-medium hover:bg-slate-600/50 hover:border-slate-500/50 transition-all duration-300 hover:scale-105"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back</span>
              </Link>
              
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent mb-2 drop-shadow-lg">
                  Collection Details
                </h1>
                <div className="h-1 w-32 bg-gradient-to-r from-cyan-300 to-blue-400 rounded-full shadow-lg shadow-cyan-300/50"></div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${getStatusColor(data.status)} text-white shadow-lg`}>
                {data.status?.toUpperCase()}
              </div>
              <div className="text-xs text-slate-400 font-mono">
                #{data._id?.slice(-8)}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Left Column */}
          <div className="space-y-8">
            
            {/* Requester Information */}
            <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-600/60 rounded-3xl p-8 hover:bg-slate-800/90 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/30">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">Requester Information</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-slate-400 text-sm">Full Name</p>
                    <p className="text-white font-semibold text-lg">{data.requesterName}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-slate-400 text-sm">Phone Number</p>
                    <p className="text-white font-mono">{data.requesterPhone}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-slate-400 text-sm">Pickup Address</p>
                    <p className="text-white">{data.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Item Information */}
            <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-600/60 rounded-3xl p-8 hover:bg-slate-800/90 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-400/30">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">Item Details</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-slate-400 text-sm">Item</p>
                    <p className="text-white font-semibold text-lg">{data.items.category} - {data.items.brand} {data.items.model}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <div>
                      <p className="text-slate-400 text-sm">Condition</p>
                      <p className="text-white font-medium">{data.items.condition}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                    <div>
                      <p className="text-slate-400 text-sm">Quantity</p>
                      <p className="text-white font-medium">{data.items.quantity}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-slate-400 text-sm">Weight</p>
                    <p className="text-white font-medium">{data.items.weightkg} kg</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse mt-2"></div>
                  <div>
                    <p className="text-slate-400 text-sm">Description</p>
                    <p className="text-white">{data.items.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            
            {/* Status & Timeline */}
            <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-600/60 rounded-3xl p-8 hover:bg-slate-800/90 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-green-400/30">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">Status & Progress</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-center">
                  <StatusBadge status={data.status} />
                </div>
                
                <StatusTimeline status={data.status} />
                
                <div className="flex items-center space-x-3 pt-4 border-t border-slate-100/50">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-slate-400 text-sm">Preferred Slot</p>
                    <p className="text-white font-medium">{data.preferredSlot || "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technician Information */}
            <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-600/60 rounded-3xl p-8 hover:bg-slate-800/90 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-400/30">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">Assigned Technician</h2>
              </div>
              
              <div className="space-y-4">
                {data.assignedTo ? (
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div>
                      <p className="text-slate-400 text-sm">Technician Name</p>
                      <p className="text-white font-semibold text-lg">{data.assignedTo.name || data.assignedTo}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                    <div>
                      <p className="text-slate-400 text-sm">Status</p>
                      <p className="text-yellow-400 font-medium">Not Assigned Yet</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Admin Assignment Panel */}
            {role === "admin" && data.status === "requested" && (
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-lg border border-blue-500/30 rounded-3xl p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-white">Assign Technician</h2>
                </div>
                
                <div className="space-y-4">
                  <select 
                    value={selectedTech} 
                    onChange={e => setSelectedTech(e.target.value)} 
                    className="w-full p-4 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all duration-300"
                  >
                    <option value="">Select Technician</option>
                    {technicians.map(t => (
                      <option key={t._id} value={t._id}>{t.name} ({t.phone})</option>
                    ))}
                  </select>

                  <button 
                    disabled={!selectedTech || assigning} 
                    onClick={handleAssign} 
                    className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
                      !selectedTech || assigning 
                        ? "bg-slate-600/50 text-slate-400 cursor-not-allowed" 
                        : "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105"
                    }`}
                  >
                    {assigning ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Assigning...</span>
                      </div>
                    ) : (
                      "Assign Technician"
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Technician Action Buttons */}
            {role === "technician" && data.status === "assigned" && (
              <button 
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105 transition-all duration-300" 
                onClick={() => handlePick(data._id)}
              >
                Pick Collection
              </button>
            )}

            {role === "technician" && data.status === "picked" && (
              <button 
                className="w-full py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-green-500/25 hover:scale-105 transition-all duration-300" 
                onClick={() => handleComplete(data._id)}
              >
                Complete Collection
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
