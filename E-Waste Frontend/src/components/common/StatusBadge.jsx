export default function StatusBadge({ status }) {
  if (!status) return null

  const base =
    "inline-block px-3 py-1 rounded text-sm font-semibold"

  const statusStyles = {
    requested: "bg-yellow-500 text-black",
    assigned: "bg-blue-500 text-white",
    picked: "bg-purple-600 text-white",
    completed: "bg-green-600 text-white",
  }

  return (
    <span className={`${base} ${statusStyles[status] || "bg-gray-500 text-white"}`}>
      {status.toUpperCase()}
    </span>
  )
}
