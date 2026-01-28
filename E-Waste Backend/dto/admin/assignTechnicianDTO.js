const assignTechnicianDTO = (body) => 
{
  return { technicianId: body.technicianId, preferredSlot: body.preferredSlot }
}

module.exports = assignTechnicianDTO
