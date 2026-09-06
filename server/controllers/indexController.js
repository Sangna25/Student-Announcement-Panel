const { getUpdatesBySemester, getPlacementsBySemester, getAllUpdates, getAllPlacements} = require("../db/queries")

const getHomePage = async(req,res) =>{

    try{
            const{password, ...user}  = req.user;
        if(req.user.role === "student"){
            
        const sem = req.user.semester;
        const updates = await getUpdatesBySemester(sem);
        const placements = await getPlacementsBySemester(sem);
        return res.status(200).json({user,updates, placements})
    } 
    const updates = await getAllUpdates();
    const placements = await getAllPlacements();
    return res.status(200).json({user,updates, placements})

    } catch(err){
        return res.status(500).json({message : `Server Error: ${err.message} `})
    }
    
}

module.exports = {getHomePage};