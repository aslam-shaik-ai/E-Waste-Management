const createTechnicianDTO = (body) => 
{
    return { name: body.name, email: body.email, password: body.password, phone: body.phone }
}

module.exports = createTechnicianDTO
