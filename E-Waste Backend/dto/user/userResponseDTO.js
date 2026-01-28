const userResponseDTO = (user) => 
{
    return { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, createdAt: user.createdAt }
}

module.exports = userResponseDTO
