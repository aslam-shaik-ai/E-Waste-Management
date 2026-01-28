const mongoose = require("mongoose")

const validateAssignTechnician = (req, res, next) => {
  const { technicianId, preferredSlot } = req.body

  // technicianId required

  if (!technicianId || !preferredSlot) {
    return res.status(400).json({
      message: "technicianId and Slot are required"
    })
  }
  if (typeof preferredSlot !== "string") {
    return res.status(400).json({
      message: "Slot must be in String Format"
    })
  }

  // must be valid ObjectId
  
  if (!mongoose.Types.ObjectId.isValid(technicianId)) {
    return res.status(400).json({
      message: "Invalid technicianId"
    })
  }

  next()
}

module.exports = {
  validateAssignTechnician
}
