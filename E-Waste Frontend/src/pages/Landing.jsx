import { Link } from "react-router-dom"
import landingBg from "../assets/landing.png"
import { useEffect } from "react"

export default function Landing() {

  useEffect(() => {

    const getApi = async() => {

      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/start`);
      const data = await res.json();
      console.log(data)
    }
    getApi()
  }, [])
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image with Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${landingBg})` }}
      >
        {/* Balanced Black Overlay - allows background image to show through */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-green-900/40 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-green-900/20"></div>
        
        {/* Additional Tech Overlay Pattern */}
        <div className="absolute inset-0 opacity-8">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #10b981 2px, transparent 2px),
                             radial-gradient(circle at 75% 75%, #059669 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>
      {/* Animated Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Tech Icons */}
        <div className="absolute top-20 left-20 w-16 h-16 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-green-500/20">
          <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        </div>

        <div className="absolute top-32 right-32 w-14 h-14 bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-emerald-500/20" style={{animationDelay: '1s'}}>
          <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>

        <div className="absolute top-48 left-1/3 w-12 h-12 bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-cyan-500/20" style={{animationDelay: '2s'}}>
          <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <div className="absolute bottom-32 left-24 w-16 h-16 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-green-500/20" style={{animationDelay: '3s'}}>
          <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>

        <div className="absolute bottom-48 right-24 w-14 h-14 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-purple-500/20" style={{animationDelay: '4s'}}>
          <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>

        <div className="absolute top-64 right-48 w-12 h-12 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-2xl flex items-center justify-center animate-float shadow-lg shadow-blue-500/20" style={{animationDelay: '5s'}}>
          <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>

        {/* Glowing Particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between p-6 lg:p-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-400/30">
            <span className="text-white font-bold text-lg">E</span>
          </div>
          <span className="text-white font-semibold text-xl">E-Waste Management</span>
        </div>

        <div className="flex items-center space-x-4">
          <Link 
            to="/login"
            className="px-6 py-2 text-slate-300 hover:text-white transition-colors duration-300"
          >
            Login
          </Link>
          <Link 
            to="/register"
            className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 hover:scale-105"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] px-6">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium tracking-wide uppercase">
              Nature Meets Technology
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Harmonizing </span>
            <span className="bg-gradient-to-r from-green-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Ecology
            </span>
            <br />
            <span className="text-white">& </span>
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent">
              Digital Future
            </span>
          </h1>

          {/* Description */}
          <p className="text-slate-300 text-lg lg:text-xl mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience the synergy of smart <span className="text-green-400 font-medium">recycling</span>. We leverage advanced 
            technology to protect our planet, turning <span className="text-emerald-400 font-medium">digital waste</span> into sustainable 
            resources.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/register"
              className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl text-white font-semibold shadow-lg hover:shadow-green-500/25 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2">
                <span>Start Recycling</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </Link>

            <Link 
              to="/login"
              className="px-8 py-4 bg-slate-800/50 backdrop-blur-lg border border-slate-600/50 rounded-2xl text-white font-semibold hover:bg-slate-700/50 hover:border-slate-500/50 transition-all duration-300 hover:scale-105"
            >
              Account Login
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-green-500/20">
            
            {/* Eco-Centric Card */}
            <div className="group text-center p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-green-500/20 hover:bg-green-500/10 hover:border-green-400/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20">
              <div className="w-12 h-12 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors duration-300">
                Eco-Centric
              </h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Prioritizing environmental health in every step.
              </p>
            </div>

            {/* Smart Tech Card */}
            <div className="group text-center p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-green-500/20 hover:bg-green-500/10 hover:border-green-400/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20">
              <div className="w-12 h-12 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors duration-300">
                Smart Tech
              </h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Digital tracking for transparent processing.
              </p>
            </div>

            {/* Sustainable Card */}
            <div className="group text-center p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-green-500/20 hover:bg-green-500/10 hover:border-green-400/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20">
              <div className="w-12 h-12 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors duration-300">
                Sustainable
              </h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Closing the loop on electronic consumption.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Central Magnifying Glass Effect - Enhanced for better visibility */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          {/* Magnifying Glass Circle */}
          <div className="w-96 h-96 rounded-full border-4 border-green-400/50 bg-green-500/10 backdrop-blur-md shadow-2xl shadow-green-500/20 animate-pulse">
            {/* Inner Nature Scene */}
            <div className="absolute inset-4 rounded-full overflow-hidden bg-gradient-to-br from-green-800/30 to-emerald-900/30 backdrop-blur-sm">
              {/* Enhanced Nature Elements */}
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-green-600/40 to-transparent"></div>
              <div className="absolute top-1/3 left-1/4 w-8 h-8 bg-green-500/50 rounded-full blur-sm animate-pulse"></div>
              <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-emerald-400/50 rounded-full blur-sm animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-green-300/50 rounded-full blur-sm animate-pulse" style={{animationDelay: '2s'}}></div>
              
              {/* Additional nature details */}
              <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-lime-400/40 rounded-full blur-sm animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute bottom-1/3 right-1/4 w-5 h-5 bg-green-400/40 rounded-full blur-sm animate-pulse" style={{animationDelay: '1.5s'}}></div>
            </div>
          </div>
          
          {/* Enhanced Magnifying Glass Handle */}
          <div className="absolute -bottom-8 -right-8 w-16 h-16 border-4 border-green-400/50 rounded-full transform rotate-45 shadow-lg shadow-green-400/20">
            <div className="absolute inset-2 bg-green-400/30 rounded-full backdrop-blur-sm"></div>
          </div>
        </div>
      </div>

      {/* Role-Based Feature Highlights Section */}
      <div className="relative z-10 py-24 px-6 bg-gradient-to-b from-black/20 via-black/30 to-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse"></div>
              <span className="text-emerald-400 text-sm font-medium tracking-wide uppercase">
                Tailored Experience
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Built for <span className="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">Every Role</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Specialized interfaces and features designed for administrators, users, and technicians.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Admin Features */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 mb-6 bg-purple-500/20 rounded-2xl flex items-center justify-center group-hover:bg-purple-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Admin Dashboard</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  Comprehensive analytics and reporting
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  System-wide compliance monitoring
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  User and technician management
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  Environmental impact tracking
                </li>
              </ul>
            </div>

            {/* User Features */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 mb-6 bg-blue-500/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">User Experience</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  Simple pickup scheduling interface
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  Personal recycling history tracking
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  Environmental impact rewards
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  Real-time collection updates
                </li>
              </ul>
            </div>

            {/* Technician Features */}
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-orange-600/5 backdrop-blur-sm border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 mb-6 bg-orange-500/20 rounded-2xl flex items-center justify-center group-hover:bg-orange-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Technician Tools</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Optimized job management system
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Secure processing documentation
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Quality assurance workflows
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Mobile-first field operations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Platform Features Section */}
      <div className="relative z-10 py-24 px-6 bg-gradient-to-b from-transparent via-black/10 to-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium tracking-wide uppercase">
                Advanced Capabilities
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Next-Generation <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Platform Features</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Powered by cutting-edge technology to deliver unparalleled efficiency and transparency in e-waste management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-green-500/20 hover:bg-green-500/10 hover:border-green-400/40 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI-Based Categorization</h3>
              <p className="text-slate-400">Intelligent waste classification using machine learning algorithms for optimal processing routes.</p>
            </div>

            <div className="group p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-green-500/20 hover:bg-green-500/10 hover:border-green-400/40 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Real-Time Tracking</h3>
              <p className="text-slate-400">Complete visibility from pickup to processing with live location updates and status notifications.</p>
            </div>

            <div className="group p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-green-500/20 hover:bg-green-500/10 hover:border-green-400/40 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Secure Data Destruction</h3>
              <p className="text-slate-400">Certified data wiping protocols ensuring complete privacy protection and regulatory compliance.</p>
            </div>

            <div className="group p-6 rounded-2xl bg-black/40 backdrop-blur-sm border border-green-500/20 hover:bg-green-500/10 hover:border-green-400/40 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Compliance Reporting</h3>
              <p className="text-slate-400">Automated generation of regulatory reports and environmental impact documentation.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-green-500/25 transition-all duration-300 hover:scale-110 group"
      >
        <svg className="w-6 h-6 text-white group-hover:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  )
}