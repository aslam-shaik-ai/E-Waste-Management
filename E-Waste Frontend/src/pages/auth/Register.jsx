import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { registerUser } from "../../services/authService"
import loginBg from "../../assets/login.png"
import loginIllustration from "../../assets/login-illustration.png"

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showSuccessNotification, setShowSuccessNotification] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      await registerUser(form)
      
      // Show success notification
      setShowSuccessNotification(true)
      
      // Navigate to login after showing notification
      setTimeout(() => {
        navigate("/login")
      }, 2500)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'phone' ? Number(value) : value
    }))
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
      <div className="relative z-10 h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-5xl mx-auto h-full max-h-[90vh]">
          <div className="bg-slate-800/30 backdrop-blur-lg border border-slate-700/40 rounded-3xl shadow-2xl shadow-black/20 overflow-hidden h-full">
            <div className="grid lg:grid-cols-2 h-full">
              
              {/* Left Side - Register Form */}
              <div className="p-8 flex flex-col justify-center bg-slate-900/40 backdrop-blur-sm">
                <div className="max-w-sm mx-auto w-full">
                  
                  {/* Header */}
                  <div className="mb-6">
                    <h1 className="text-2xl font-bold text-white mb-2 flex items-center space-x-2">
                      <span>Join Us</span>
                      <span className="text-xl">🚀</span>
                    </h1>
                    <p className="text-slate-400 text-sm">Create your account to start recycling.</p>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <p className="text-red-400 text-xs">{error}</p>
                    </div>
                  )}

                  {/* Register Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name Field */}
                    <div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full p-3 bg-slate-800/50 border border-slate-600/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm text-sm"
                        required
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full p-3 bg-slate-800/50 border border-slate-600/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm text-sm"
                        required
                      />
                    </div>

                    {/* Password Field */}
                    <div>
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full p-3 bg-slate-800/50 border border-slate-600/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm text-sm"
                        required
                      />
                    </div>

                    {/* Phone Field */}
                    <div>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full p-3 bg-slate-800/50 border border-slate-600/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm text-sm"
                        required
                      />
                    </div>

                    {/* Register Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Creating Account...</span>
                        </>
                      ) : (
                        <>
                          <span>Register</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Login Link */}
                  <div className="mt-4 text-center">
                    <p className="text-slate-400 text-xs">
                      Already have an account?{" "}
                      <Link 
                        to="/login" 
                        className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300"
                      >
                        Login here
                      </Link>
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="mt-6 text-center">
                    <p className="text-slate-500 text-xs">
                      © 2026 E-Waste Management. All Rights Reserved
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - Illustration */}
              <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/50 p-8 flex flex-col justify-center items-center relative overflow-hidden backdrop-blur-sm">
                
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
                <div className="absolute top-1/4 right-1/4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>

                {/* Illustration */}
                <div className="relative z-10 text-center">
                  <div className="mb-6">
                    <img 
                      src={loginIllustration} 
                      alt="Be Part of the Solution Illustration" 
                      className="w-64 h-64 object-contain mx-auto"
                    />
                  </div>
                  
                  <h2 className="text-xl font-bold text-white mb-3">
                    Be Part of the Solution
                  </h2>
                  <p className="text-slate-300 text-center max-w-sm text-sm">
                    Join our community and contribute to a sustainable electronic future.
                  </p>
                </div>

                {/* Floating Elements - Enhanced */}
                <div className="absolute top-16 left-16 w-10 h-10 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-lg animate-float shadow-lg shadow-blue-500/20"></div>
                <div className="absolute bottom-24 right-12 w-6 h-6 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-full animate-float shadow-lg shadow-green-500/20" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-1/2 left-6 w-4 h-4 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-lg animate-float shadow-lg shadow-purple-500/20" style={{animationDelay: '2s'}}></div>
                <div className="absolute top-12 right-24 w-3 h-3 bg-cyan-500/30 rounded-full animate-pulse"></div>
                <div className="absolute bottom-16 left-24 w-2 h-2 bg-yellow-500/30 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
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
            <div className="bg-gradient-to-br from-blue-500/90 to-indigo-600/90 backdrop-blur-lg border border-blue-400/30 rounded-3xl p-8 shadow-2xl shadow-blue-500/20 max-w-md mx-auto transform animate-bounce">
              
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
                  Welcome to the Team! 🎉
                </h2>
                <p className="text-blue-100 text-lg font-medium">
                  Account created successfully
                </p>
              </div>

              {/* Ghibli-style character/mascot area */}
              <div className="text-center mb-4">
                <div className="inline-block p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                  <div className="text-4xl mb-2">🌱</div>
                  <p className="text-white/80 text-sm">
                    Ready to make a difference
                  </p>
                </div>
              </div>

              {/* Loading indicator */}
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 text-white/90">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></div>
                  <span className="ml-2 text-sm">Redirecting to login...</span>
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
                <div className="w-3 h-3 bg-blue-400/60 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-indigo-400/60 rounded-full animate-bounce delay-200"></div>
                <div className="w-4 h-4 bg-purple-400/60 rounded-full animate-bounce delay-400"></div>
                <div className="w-2 h-2 bg-cyan-400/60 rounded-full animate-bounce delay-600"></div>
                <div className="w-3 h-3 bg-teal-400/60 rounded-full animate-bounce delay-800"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
