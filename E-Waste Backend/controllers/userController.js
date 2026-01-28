const { hash } = require('bcrypt')
const User=require('../models/User')
const createUserDTO = require('../dto/user/createUserDTO')
const createTechnicianDTO = require('../dto/admin/createTechnicianDTO')

// USER REGISTER

const createUser=async(req, res)=>
{
    try
    {
        const data=createUserDTO(req.body)

        const exists=await User.findOne({email: data.email})

        if(exists)
        {
            return res.status(400).json({message: "Email is already Registered!"})
        }

        const passwordHash=await hash(data.password, 10)

        await User.create({...data, passwordHash, role: "user"})  // FORCED USER
        
        res.status(201).json({message: "User Got Created Successfully!"})
    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
}

//ADMIN CREATES TECHNICIAN

const createTechnician = async (req, res) => 
{
  try 
  {
    const data=createTechnicianDTO(req.body)

    const exists = await User.findOne({ email: data.email })

    if (exists) 
    {
      return res.status(400).json({ message: "Email already exists" })
    }

    const passwordHash = await hash(data.password, 10)

    await User.create({...data, passwordHash, role: "technician"})  // FORCED TECHNICIAN
    res.status(201).json({ message: "Technician created successfully" })
  } 
  catch (err) 
  {
    res.status(500).json({ message: err.message })
  }
}

// Admin: get all technicians

const getAllTechnicians = async (req, res) => {
  try {
    const technicians = await User.find(
      { role: "technician" },
    )

    res.status(200).json(technicians)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET

const getAllUsers=async(req, res)=>
{
  try
  {
    const users=await User.find()
    res.status(200).json(users)
  }
  catch(err)
  {
    res.status(500).json({message: err.message})
  }
}

// GET By ID

const getUserById=async(req, res)=>
{
  try
  {
    const requestedUserId=req.params.id
    const loggedInUser=req.user  // From auth middleware

    if(loggedInUser.role!=="admin" && loggedInUser.id!==requestedUserId)
    {
      return res.status(403).json({message: "Access Denied"})
    }
    const user=await User.findById(requestedUserId)
    res.status(200).json(user)
  }
  catch(err)
  {
    res.status(500).json({message: err.message})
  }
}

// PUT By ID

const updateUser=async(req, res)=>
{
  try
  {
    const requestedUserId = req.params.id
    const loggedInUser = req.user  // From auth middleware
    const data=req.body

    if(loggedInUser.role !== "admin" && loggedInUser.id !== requestedUserId) 
    {
      return res.status(403).json({ message: "Access denied" })
    }
    const user=await User.findByIdAndUpdate(requestedUserId, data, {new: true})
    res.status(200).json(user)
  }
  catch(err)
  {
    res.status(400).json({message: err.message})
  }
}

// DELETE By ID

const deleteUser=async(req, res)=>
{
  try
  {
    const id=req.params.id
    const loggedInUser = req.user  // From auth middleware
    if(loggedInUser.role!=="admin")
    {
      return res.status(403).json({message: "Admin Only"})
    }
    await User.findByIdAndDelete(id)
    res.status(200).json({message: "User Got Deleted Successfully!"})
  }
  catch(err)
  {
    res.status(500).json({message: err.message})
  }
}
module.exports={createUser, createTechnician, getAllTechnicians, getAllUsers, getUserById, updateUser, deleteUser}

