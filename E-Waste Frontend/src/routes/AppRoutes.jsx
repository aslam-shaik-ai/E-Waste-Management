import { BrowserRouter, Routes, Route } from "react-router-dom"
import Landing from "../pages/Landing"
import Login from "../pages/auth/Login"
import Register from "../pages/auth/Register"
import UserDashboard from "../pages/user/UserDashboard"
import AdminDashboard from "../pages/admin/AdminDashboard"
import TechnicianDashboard from "../pages/technician/TechnicianDashboard"
import ProtectedRoute from "./ProtectedRoute"
import CreateCollection from "../pages/user/CreateCollection"
import CollectionDetails from "../pages/common/CollectionDetails"

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user" element={<ProtectedRoute role='user'><UserDashboard /></ProtectedRoute>} />
        <Route path="/user/create-collection" element={<ProtectedRoute role='user'><CreateCollection /></ProtectedRoute>} />
        <Route path="/collection/:id" element={<ProtectedRoute role={['user', 'admin', 'technician']}><CollectionDetails /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role='admin'><AdminDashboard /></ProtectedRoute>} />
        <Route path="/technician" element={<ProtectedRoute role='technician'><TechnicianDashboard /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}
