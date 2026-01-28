import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token")
  const userRole = localStorage.getItem("role")

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (role) {
    if(Array.isArray(role)) {
      if(!role.includes(userRole)){
        return <Navigate to='/login' replace />
      }
  } else {
    if(role!==userRole) {
      return <Navigate to='/login' replace />
    }
  }
}
return children
}
