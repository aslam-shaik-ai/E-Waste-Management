const collectionResponseDTO = (collection) => 
{
  return {
     id: collection._id, 
     name: collection.name, 
     status: collection.status, 
     userId: collection.userId, 
     technicianId: collection.technicianId, 
     createdAt: collection.createdAt 
    }
}

module.exports = collectionResponseDTO
