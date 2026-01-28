const { createItemDTO } = require('../dto/item/createItemDTO');
const EwasteItem = require('../models/EwasteItem');

// POST

const createItem=async(req, res)=>
{
    try
    {
        const data=createItemDTO(req.body)
        const item=await EwasteItem.create(data)
        res.status(201).json(item)
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
}
// GET

const getAllItems=async(req, res)=>
{
    try
    {
        const items=await EwasteItem.find()
        res.status(200).json(items)
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
}

// GET BY ID

const getItemById=async(req, res)=>
{
    const id=req.params.id
    try
    {
        const item=await EwasteItem.findById(id)

        if(!item)
            return res.status(404).json({message: "Item Not Found"})
        res.json(item)
    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
}

// PUT By ID

const updateItem=async(req, res)=>
{
    const id=req.params.id
    try
    {
        const data=createItemDTO(req.body)

        const item=await EwasteItem.findByIdAndUpdate(id, data, {new: true})

        if(!item)
            return res.status(404).json({message: "Item Not Found"})
        res.json({message: "Item Updated Successfully!"})
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
}

// DELETE By ID

const deleteItem=async(req, res)=>
{
    const id=req.params.id
    try
    {
        const item=await EwasteItem.findByIdAndDelete(id)
        if(!item)
            return res.status(400).json({message: "Record Not Found"})
        res.json({message: "Item got Deleted"})
    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
}
module.exports={createItem, getAllItems, getItemById, updateItem, deleteItem}
