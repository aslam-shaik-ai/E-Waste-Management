import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { loginUser } from "../../services/authService"
import loginBg from "../../assets/login.png"
import loginIllustration from "../../assets/login-illustration.png"

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showSuccessNotification, setShowSuccessNotification] = useState(false)
  const [userRole, setUserRole] = useState("")

  const TEST_CREDENTIALS = {
    admin: {
      email: "aslam@gmail.com",
      password: "aslam@786",
    },
    user: {
      email: "yash@gmail.com",
      password: "yash@123",
    },
    technician: {
      email: "lokesh@gmail.com",
      password: "lokesh@123",
    },
  }

  const getRoleDisplayName = (role) => {
    switch (role) {
      case "admin": return "Administrator"
      case "user": return "User"
      case "technician": return "Technician"
      default: return "User"
    }
  }

  const handleTestLogin = async (role) => {
    const creds = TEST_CREDENTIALS[role]
    setEmail(creds.email)
    setPassword(creds.password)
    
    // Automatically submit the login
    setError("")
    setLoading(true)

    try {
      const res = await loginUser(creds)

      localStorage.setItem("token", res.token)
      localStorage.setItem("role", res.role)
      localStorage.setItem("userName", res.name || creds.email)

      // Show success notification
      setUserRole(res.role)
      setShowSuccessNotification(true)

      // Navigate after showing notification
      setTimeout(() => {
        if (res.role === "admin") navigate("/admin")
        if (res.role === "user") navigate("/user")
        if (res.role === "technician") navigate("/technician")
      }, 2500)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await loginUser({ email, password })

      localStorage.setItem("token", res.token)
      localStorage.setItem("role", res.role)
      localStorage.setItem("userName", res.name || email)

      // Show success notification
      setUserRole(res.role)
      setShowSuccessNotification(true)

      // Navigate after showing notification
      setTimeout(() => {
        if (res.role === "admin") navigate("/admin")
        if (res.role === "user") navigate("/user")
        if (res.role === "technician") navigate("/technician")
      }, 2500)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image with Lighter Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        {/* Lighter Gradient Overlay - allows background image to show through */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/75"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-slate-800/20"></div>
        
        {/* Tech Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>

      {/* Back to Website Button */}
      <div className="absolute top-6 left-6 z-20">
        <Link 
          to="/"
          className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-sm">Back to Website</span>
        </Link>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-5xl mx-auto">
          <div className="bg-slate-800/30 backdrop-blur-lg border border-slate-700/40 rounded-3xl shadow-2xl shadow-black/20 overflow-hidden">
            <div className="grid lg:grid-cols-2 min-h-[600px]">
              
              {/* Left Side - Login Form */}
              <div className="p-12 flex flex-col justify-center bg-slate-900/40 backdrop-blur-sm">
                <div className="max-w-sm mx-auto w-full">
                  
                  {/* Header */}
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center space-x-2">
                      <span>Welcome Back</span>
                      <span className="text-2xl">👋</span>
                    </h1>
                    <p className="text-slate-400">Please enter your details</p>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <p className="text-red-400 text-sm">{error}</p>
                    </div>
                  )}

                  {/* Login Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Username/Email Field */}
                    <div>
                      <input
                        type="email"
                        placeholder="Enter Username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-4 bg-slate-800/50 border border-slate-600/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm"
                        required
                      />
                    </div>

                    {/* Password Field */}
                    <div>
                      <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-4 bg-slate-800/50 border border-slate-600/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm"
                        required
                      />
                    </div>

                    {/* Login Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >

                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Signing In...</span>
                        </>
                      ) : (
                        <>
                          <span>Login</span>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Register Link */}
                  <div className="mt-8 text-center">
                    <p className="text-slate-300 text-sm">
                      Don't have an account?{" "}
                      <Link 
                        to="/register" 
                        className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300"
                      >
                        Create one
                      </Link>
                    </p>
                  </div>
                  <div className="mt-6">
                    <p className="text-center text-slate-300 text-sm mb-3">
                      Quick Test Login 👇⚡
                    </p>

                    <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => handleTestLogin("admin")}
                        className="py-2 rounded-xl bg-purple-600/20 text-purple-300 hover:bg-purple-600/30 hover:text-purple-200 transition-all duration-300"
                      >
                        👑 Admin
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTestLogin("user")}
                        className="py-2 rounded-xl bg-green-600/20 text-green-300 hover:bg-green-600/30 hover:text-green-200 transition-all duration-300"
                      >
                        🌱 User
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTestLogin("technician")}
                        className="py-2 rounded-xl bg-blue-600/20 text-blue-300 hover:bg-blue-600/30 hover:text-blue-200 transition-all duration-300"
                      >
                        🔧 Tech
                      </button>
                    </div>
                  </div>
                  

                  {/* Footer */}
                  <div className="mt-12 text-center">
                    <p className="text-slate-300 text-xs">
                      © 2026 E-Waste Management. All Rights Reserved
                    </p>
                    
                  </div>
                </div>
              </div>

              {/* Right Side - Illustration */}
              <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/50 p-12 flex flex-col justify-center items-center relative overflow-hidden backdrop-blur-sm">
                
                {/* Modern Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `
                      radial-gradient(circle at 25% 25%, #3b82f6 2px, transparent 2px),
                      radial-gradient(circle at 75% 75%, #10b981 1px, transparent 1px),
                      linear-gradient(45deg, transparent 40%, rgba(59, 130, 246, 0.1) 50%, transparent 60%)
                    `,
                    backgroundSize: '40px 40px, 30px 30px, 100px 100px'
                  }}></div>
                </div>

                {/* Animated Glow Effects */}
                <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>

                {/* Illustration */}
                <div className="relative z-10 text-center">
                  <div className="mb-8">
                    <img 
                      src={loginIllustration} 
                      alt="Smart Management Illustration" 
                      className="w-80 h-80 object-contain mx-auto"
                    />
                  </div>
                  
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Smart Management
                  </h2>
                  <p className="text-slate-300 text-center max-w-sm">
                    Efficiently track and process electronic waste for a greener future.
                  </p>
                </div>

                {/* Floating Elements - Enhanced */}
                <div className="absolute top-20 left-20 w-12 h-12 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-lg animate-float shadow-lg shadow-blue-500/20"></div>
                <div className="absolute bottom-32 right-16 w-8 h-8 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-full animate-float shadow-lg shadow-green-500/20" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-1/2 left-8 w-6 h-6 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-lg animate-float shadow-lg shadow-purple-500/20" style={{animationDelay: '2s'}}></div>
                <div className="absolute top-16 right-32 w-4 h-4 bg-cyan-500/30 rounded-full animate-pulse"></div>
                <div className="absolute bottom-20 left-32 w-3 h-3 bg-yellow-500/30 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {showSuccessNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="relative">
            {/* Main Notification Card */}
            <div className="bg-gradient-to-br from-emerald-500/90 to-green-600/90 backdrop-blur-lg border border-emerald-400/30 rounded-3xl p-8 shadow-2xl shadow-emerald-500/20 max-w-md mx-auto transform animate-bounce">
              
              {/* Ghibli-style decorative elements */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-400/50"></div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-cyan-400 rounded-full animate-pulse delay-500 shadow-lg shadow-cyan-400/50"></div>
              <div className="absolute top-4 right-8 w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-1000"></div>
              
              {/* Success Icon */}
              <div className="text-center mb-6">
                <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
                  <svg className="w-10 h-10 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                
                <h2 className="text-2xl font-bold text-white mb-2">
                  Welcome Back! ✨
                </h2>
                <p className="text-emerald-100 text-lg font-medium">
                  {getRoleDisplayName(userRole)} logged in successfully
                </p>
              </div>

              {/* Ghibli-style character/mascot area */}
              <div className="text-center mb-4">
                <div className="inline-block p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                  <div className="text-4xl mb-2">
                    {userRole === "admin" && "👑"}
                    {userRole === "user" && "🌱"}
                    {userRole === "technician" && "🔧"}
                  </div>
                  <p className="text-white/80 text-sm">
                    {userRole === "admin" && "Managing the future"}
                    {userRole === "user" && "Growing greener tomorrow"}
                    {userRole === "technician" && "Building sustainability"}
                  </p>
                </div>
              </div>



              {/* Loading indicator */}
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 text-white/90">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></div>
                  <span className="ml-2 text-sm">Redirecting to dashboard...</span>
                </div>
              </div>

              {/* Floating particles */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
                <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-white/60 rounded-full animate-ping delay-300"></div>
                <div className="absolute bottom-1/4 left-2/3 w-1 h-1 bg-white/60 rounded-full animate-ping delay-700"></div>
              </div>
            </div>

            {/* Ghibli-style bottom decoration */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-emerald-400/60 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-green-400/60 rounded-full animate-bounce delay-200"></div>
                <div className="w-4 h-4 bg-teal-400/60 rounded-full animate-bounce delay-400"></div>
                <div className="w-2 h-2 bg-cyan-400/60 rounded-full animate-bounce delay-600"></div>
                <div className="w-3 h-3 bg-blue-400/60 rounded-full animate-bounce delay-800"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
