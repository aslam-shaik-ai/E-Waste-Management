export default function StatusTimeline({ status }) {
  const steps = ["requested", "assigned", "picked", "completed"]

  const getStepColor = (step, currentStatus, index) => {
    const currentIndex = steps.indexOf(currentStatus)
    const isActive = currentIndex >= index
    
    if (isActive) {
      switch (step) {
        case 'requested': return 'bg-yellow-400 shadow-lg shadow-yellow-400/50'
        case 'assigned': return 'bg-blue-400 shadow-lg shadow-blue-400/50'
        case 'picked': return 'bg-purple-400 shadow-lg shadow-purple-400/50'
        case 'completed': return 'bg-green-400 shadow-lg shadow-green-400/50'
        default: return 'bg-gray-400'
      }
    }
    return 'bg-slate-600 border-2 border-slate-500'
  }

  const getTextColor = (step, currentStatus, index) => {
    const currentIndex = steps.indexOf(currentStatus)
    const isActive = currentIndex >= index
    
    if (isActive) {
      switch (step) {
        case 'requested': return 'text-yellow-300 font-semibold'
        case 'assigned': return 'text-blue-300 font-semibold'
        case 'picked': return 'text-purple-300 font-semibold'
        case 'completed': return 'text-green-300 font-semibold'
        default: return 'text-white font-semibold'
      }
    }
    return 'text-slate-400'
  }

  return (
    <div className="space-y-6 mt-6">
      {/* Progress Bar */}
      <div className="relative">
        <div className="flex justify-between items-center">
          {steps.map((step, index) => {
            const currentIndex = steps.indexOf(status)
            const isActive = currentIndex >= index
            const isCurrent = currentIndex === index
            
            return (
              <div key={step} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                    getStepColor(step, status, index)
                  } ${isCurrent ? 'animate-pulse scale-110' : ''}`}
                >
                  {isActive && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className={`text-xs mt-2 capitalize transition-all duration-300 ${getTextColor(step, status, index)}`}>
                  {step}
                </span>
              </div>
            )
          })}
        </div>
        
        {/* Progress Line */}
        <div className="absolute top-3 left-3 right-3 h-0.5 bg-slate-600 -z-10">
          <div 
            className="h-full bg-gradient-to-r from-yellow-400 via-blue-400 via-purple-400 to-green-400 transition-all duration-500 rounded-full"
            style={{ 
              width: `${(steps.indexOf(status) / (steps.length - 1)) * 100}%` 
            }}
          />
        </div>
      </div>
      
      {/* Status Labels */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50">
        {steps.map((step, index) => {
          const currentIndex = steps.indexOf(status)
          const isActive = currentIndex >= index
          const isCurrent = currentIndex === index
          
          return (
            <div key={step} className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ${
              isCurrent ? 'bg-slate-700/50 border border-slate-600/50' : ''
            }`}>
              <div
                className={`w-3 h-3 rounded-full ${getStepColor(step, status, index)}`}
              />
              <div>
                <p className={`text-sm capitalize ${getTextColor(step, status, index)}`}>
                  {step}
                </p>
                {isCurrent && (
                  <p className="text-xs text-slate-400">Current Status</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
