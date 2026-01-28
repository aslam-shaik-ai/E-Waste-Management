import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6 text-gray-900 dark:text-white">
          {children}
        </main>
      </div>
    </div>
  )
}
