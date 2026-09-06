const { getPlacementsBySemester, getAllPlacements, getPlacementById, createPlacement, deletePlacement } = require("../db/queries")

const getPlacementsController = async(req, res) =>{
    try{
        if(req.user.role ==="student"){
            const sem = req.user.semester;
            const placements = await getPlacementsBySemester(sem);
            return res.status(200).json({placements}); 
        } 
        const placements = await getAllPlacements();
        return res.status(200).json({placements});
    } catch(err){
        return res.status(500).json({message:`${err.message}`})
    }
}

const getPlacementByIdController = async(req,res) =>{
    try{
        const {id} = req.params;
        const placement = await getPlacementById(id);
        return res.status(200).json({placement})
    } catch(err){
        return res.status(500).json({message:`${err.message}`})
    }
}

const newPlacementController = async(req,res)=>{
    try {
    const {company, role_name, description, semester, deadline, eligibility} = req.body;
    const  user_id = req.user.id;
    await createPlacement(company, role_name, description, semester, deadline, eligibility, user_id);
    return res.status(201).json({message:"New Placement created successfully"});
    } catch (err){
        return res.status(500).json({message: `Placement can't be created: ${err.message}`})
    }
}

const deletePlacementController = async(req,res)=>{
    try {
        const {id} =req.params;
        await deletePlacement(id);
        return res.status(200).json({message:"Deleted placement successfully"})
    } catch(err){
        return res.status(500).json({message:`Placement can't be deleted: ${err.message}`})
        
    }
}

module.exports={getPlacementsController,getPlacementByIdController, newPlacementController, deletePlacementController}