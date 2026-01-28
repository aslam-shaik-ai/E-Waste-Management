import { useEffect, useState } from "react"
import { createCollection } from "../../services/collectionService"
import { getAllItems } from "../../services/itemService"
import { Link } from "react-router-dom"

export default function CreateCollection() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    requesterName: "",
    requesterPhone: "",
    address: "",
    items: "",       // Changed back to string for single item ID
    notes: ""
  })

  const [selectedItems, setSelectedItems] = useState([]) // Track selected items with quantities

  // Fetch items for dropdown
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getAllItems()
        console.log("ITEMS FROM API 👉", data)
        setItems(Array.isArray(data) ? data : [])
      } catch (err) {
        alert("Failed to load items")
      }
    }
    fetchItems()
  }, [])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const addItem = (itemId) => {
    if (!itemId) return
    
    const item = items.find(i => i._id === itemId)
    if (!item) return

    // Check if item already exists
    const existingIndex = selectedItems.findIndex(si => si.itemId === itemId)
    
    if (existingIndex >= 0) {
      // Increase quantity if item already exists
      const updatedItems = [...selectedItems]
      updatedItems[existingIndex].quantity += 1
      setSelectedItems(updatedItems)
      updateFormItems(updatedItems)
    } else {
      // Add new item with quantity 1
      const newItems = [...selectedItems, {
        itemId: itemId,
        item: item,
        quantity: 1
      }]
      setSelectedItems(newItems)
      updateFormItems(newItems)
    }
  }

  const updateItemQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId)
      return
    }

    const updatedItems = selectedItems.map(si => 
      si.itemId === itemId ? { ...si, quantity: newQuantity } : si
    )
    setSelectedItems(updatedItems)
    updateFormItems(updatedItems)
  }

  const removeItem = (itemId) => {
    const updatedItems = selectedItems.filter(si => si.itemId !== itemId)
    setSelectedItems(updatedItems)
    updateFormItems(updatedItems)
  }

  const updateFormItems = (itemsList) => {
    
    if (itemsList.length > 0) {
      setForm(prev => ({ ...prev, items: itemsList[0].itemId }))
    } else {
      setForm(prev => ({ ...prev, items: "" }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    console.log("FORM BEFORE SUBMIT:", form)

    if (
      !form.requesterName ||
      !form.requesterPhone ||
      !form.address ||
      !form.items ||
      !form.notes
    ) {
      alert("All fields are required and at least one item must be selected")
      return
    }

    try {
      setLoading(true)
      await createCollection(form)
      alert("Collection created successfully")

      setForm({
        requesterName: "",
        requesterPhone: "",
        address: "",
        items: "",
        notes: ""
      })
      setSelectedItems([])
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || "Create failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 p-8 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent mb-4 drop-shadow-lg">
              Create New Collection
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-cyan-300 to-blue-400 rounded-full mx-auto shadow-lg shadow-cyan-300/50"></div>
            <p className="text-slate-400 mt-4">Schedule your e-waste pickup with our futuristic collection system</p>
          </div>

          {/* Form Container */}
          <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-600/60 rounded-3xl p-8 shadow-2xl shadow-purple-500/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name Field */}
              <div className="group">
                <label className="block text-slate-300 text-sm font-medium mb-2 group-focus-within:text-cyan-400 transition-colors duration-300">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>Full Name</span>
                  </div>
                </label>
                <input
                  name="requesterName"
                  value={form.requesterName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full p-4 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 hover:bg-slate-700/70"
                />
              </div>

              {/* Phone Field */}
              <div className="group">
                <label className="block text-slate-300 text-sm font-medium mb-2 group-focus-within:text-cyan-400 transition-colors duration-300">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>Phone Number</span>
                  </div>
                </label>
                <input
                  name="requesterPhone"
                  value={form.requesterPhone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full p-4 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 hover:bg-slate-700/70"
                />
              </div>

              {/* Address Field */}
              <div className="group">
                <label className="block text-slate-300 text-sm font-medium mb-2 group-focus-within:text-cyan-400 transition-colors duration-300">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Pickup Address</span>
                  </div>
                </label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your complete address"
                  className="w-full p-4 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 hover:bg-slate-700/70"
                />
              </div>

              {/* Items Selection */}
              <div className="group">
                <label className="block text-slate-300 text-sm font-medium mb-2 group-focus-within:text-cyan-400 transition-colors duration-300">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                    <span>E-Waste Items</span>
                  </div>
                </label>
                
                {/* Item Selector */}
                <div className="relative mb-4">
                  <select
                    onChange={(e) => addItem(e.target.value)}
                    value=""
                    className="w-full p-4 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 hover:bg-slate-700/70 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-800 text-slate-400">Select E-Waste Item to Add</option>
                    {items.length > 0 && items.map(item => (
                      <option key={item._id} value={item._id} className="bg-slate-800 text-white">
                        {item.category} – {item.brand} – {item.model} – {item.condition}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* Selected Items List */}
                {selectedItems.length > 0 && (
                  <div className="space-y-3 p-4 bg-slate-700/30 border border-slate-600/30 rounded-xl">
                    <h4 className="text-slate-300 font-medium flex items-center space-x-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span>Selected Items ({selectedItems.length})</span>
                    </h4>
                    
                    {selectedItems.map((selectedItem) => (
                      <div key={selectedItem.itemId} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-600/30">
                        <div className="flex-1">
                          <p className="text-white font-medium text-sm">
                            {selectedItem.item.category} – {selectedItem.item.brand} – {selectedItem.item.model}
                          </p>
                          <p className="text-slate-400 text-xs">
                            Condition: {selectedItem.item.condition} | Weight: {selectedItem.item.weightkg}kg each
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-2">
                            <button
                              type="button"
                              onClick={() => updateItemQuantity(selectedItem.itemId, selectedItem.quantity - 1)}
                              className="w-8 h-8 bg-slate-600/50 hover:bg-slate-600 rounded-lg flex items-center justify-center text-white transition-colors duration-200"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            
                            <span className="w-12 text-center text-white font-semibold bg-slate-700/50 py-1 px-2 rounded">
                              {selectedItem.quantity}
                            </span>
                            
                            <button
                              type="button"
                              onClick={() => updateItemQuantity(selectedItem.itemId, selectedItem.quantity + 1)}
                              className="w-8 h-8 bg-slate-600/50 hover:bg-slate-600 rounded-lg flex items-center justify-center text-white transition-colors duration-200"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            </button>
                          </div>
                          
                          {/* Remove Button */}
                          <button
                            type="button"
                            onClick={() => removeItem(selectedItem.itemId)}
                            className="w-8 h-8 bg-red-500/20 hover:bg-red-500/30 rounded-lg flex items-center justify-center text-red-400 transition-colors duration-200"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {/* Total Summary */}
                    <div className="pt-3 border-t border-slate-600/30">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Total Items:</span>
                        <span className="text-cyan-400 font-semibold">
                          {selectedItems.reduce((sum, item) => sum + item.quantity, 0)} units
                        </span>
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="text-slate-400">Total Weight:</span>
                        <span className="text-purple-400 font-semibold">
                          {selectedItems.reduce((sum, item) => sum + (item.item.weightkg * item.quantity), 0)} kg
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Notes Field */}
              <div className="group">
                <label className="block text-slate-300 text-sm font-medium mb-2 group-focus-within:text-cyan-400 transition-colors duration-300">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span>Additional Notes</span>
                  </div>
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Describe the item condition, special instructions, or any additional details..."
                  rows={4}
                  className="w-full p-4 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 hover:bg-slate-700/70 resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button 
                  type="submit" 
                  disabled={selectedItems.length === 0 || loading} 
                  className={`flex-1 group relative px-8 py-4 rounded-2xl font-semibold shadow-lg transition-all duration-300 overflow-hidden ${
                    selectedItems.length === 0 || loading 
                      ? "bg-slate-600/50 text-slate-400 cursor-not-allowed" 
                      : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-green-500/25 hover:scale-105"
                  }`}
                >
                  {!loading && selectedItems.length === 0 && (
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                  <div className="relative flex items-center justify-center space-x-2">
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Creating Collection...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Create Collection</span>
                      </>
                    )}
                  </div>
                </button>

                <Link 
                  to="/user" 
                  className="flex-1 sm:flex-none group relative px-8 py-4 bg-slate-700/50 border border-slate-600/50 rounded-2xl text-slate-300 font-semibold text-center hover:bg-slate-600/50 hover:border-slate-500/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>Back To Collections</span>
                  </div>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
