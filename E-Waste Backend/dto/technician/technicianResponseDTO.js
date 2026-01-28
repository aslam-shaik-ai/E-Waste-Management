const technicianResponseDTO = (tech) => 
{
  return { id: tech._id, name: tech.name, email: tech.email, phone: tech.phone, role: tech.role }
}

module.exports = technicianResponseDTO
