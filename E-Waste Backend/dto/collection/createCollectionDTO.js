const createCollectionDTO = (body) => 
{
  return { requesterName: body.requesterName, requesterPhone: body.requesterPhone, address: body.address, items: body.items, notes: body.notes}
}

module.exports = createCollectionDTO
