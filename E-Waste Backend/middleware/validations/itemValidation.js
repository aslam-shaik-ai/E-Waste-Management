const validateItem = (req, res, next) => {
  const { category, condition, quantity } = req.body

  if (!category || !condition) {
    return res.status(400).json({
      message: "Category and condition are required"
    })
  }

  if (!['working', 'non-working', 'broken', 'parts'].includes(condition)) {
    return res.status(400).json({
      message: "Invalid condition value"
    })
  }

  if (quantity !== undefined && quantity <= 0) {
    return res.status(400).json({
      message: "Quantity must be greater than 0"
    })
  }

  next()
}

module.exports = { validateItem }
