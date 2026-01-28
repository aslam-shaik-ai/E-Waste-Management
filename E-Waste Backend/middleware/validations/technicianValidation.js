const validateCreateTechnician = (req, res, next) => {
  const { name, email, password, phone } = req.body

  // Required fields
  if (!name || !email || !password || !phone) {
    return res.status(400).json({
      message: "Name, email, password and phone are required"
    })
  }

  // Name validation
  if (typeof name !== "string" || name.length < 3) {
    return res.status(400).json({
      message: "Name must be at least 3 characters"
    })
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format"
    })
  }

  // Password validation
  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters"
    })
  }

  // Phone validation (Number type)
  if (phone !== undefined) {
    if (typeof phone !== "number") {
      return res.status(400).json({
        message: "Phone number must be numeric"
      })
    }

    if (phone < 1000000000 || phone > 9999999999) {
      return res.status(400).json({
        message: "Phone number must be exactly 10 digits"
      })
    }
  }

  next()
}

module.exports = {
  validateCreateTechnician
}
