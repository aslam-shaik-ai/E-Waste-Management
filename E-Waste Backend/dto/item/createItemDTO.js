const createItemDTO = (body) => {
  return {
    category: body.category,
    brand: body.brand || null,
    model: body.model || null,
    description: body.description || null,
    condition: body.condition,
    quantity: body.quantity ?? 1,
    weightkg: body.weightkg ?? 0
  }
}

module.exports = { createItemDTO }
