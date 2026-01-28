const mongoose = require("mongoose")

const validateCreateCollection = (req, res, next) => {
  const { requesterName, requesterPhone, items, address, notes } = req.body

  // Required fields

  if (!requesterName || !requesterPhone || !items || !address || !notes) {
    return res.status(400).json({
      message: "Required Fields need to be filled"
    })
  }

  // Requester Name

  if (typeof requesterName !== "string" || requesterName.length < 4) {
    return res.status(400).json({
      message: "Requester name must be at least 4 characters"
    })
  }

  // Requester Phone

  if (!/^[0-9]{10}$/.test(requesterPhone)) {
    return res.status(400).json({
      message: "Requester phone must be a valid 10-digit number"
    })
  }

  // items must be ObjectId

  if (!mongoose.Types.ObjectId.isValid(items)) {
    return res.status(400).json({
      message: "Invalid items id"
    })
  }

  // Notes

  if (typeof notes!=="string") {
    return res.status(400).json({
      message: "Notes must be in String Format"
    })
  }

  // address validation 

  if (typeof address !== "string" || address.length < 4) {
    return res.status(400).json({
      message: "Address must be at least 4 characters"
    })
  }

  // ❌ BLOCK ADMIN-ONLY FIELDS IF USER TRIES
  
  const forbiddenFields = [ "preferredSlot", "assignedTo", "pickupAt", "completedAt", "updatedAt"
  ]

  for (const field of forbiddenFields) {
    if (req.body[field] !== undefined) {
      return res.status(400).json({
        message: `${field} cannot be set by user`
      })
    }
  }

  next()
}

module.exports = {
  validateCreateCollection
}
