const { getUpdatesBySemester, getAllUpdates, createUpdate, deleteUpdate } = require("../db/queries");

const getUpdatesController = async(req,res) =>{
   
    try {
        if(req.user.role === "student") {
            const sem = req.user.semester;
            const updates = await getUpdatesBySemester(sem);

            return res.status(200).json({updates})
        }
        const updates = await getAllUpdates();
        return res.status(200).json({updates})
    } catch (err){
        return res.status(500).json({message: "Server Error"})
    }
}

const newUpdateController = async(req, res) =>{
    try{
      
        const {title, text, category, semester, deadline} = req.body;
        const user_id= req.user.id;
        await createUpdate(title, text, category, semester, deadline, user_id);
        return res.status(201).json({message:"update created successfully"});

    
    } catch(err){
        
        return res.status(500).json({message:`Update cant be created error: ${err.message}`})
    }
    
}


const deleteUpdateController = async(req,res) =>{
    try{
        const {id} = req.params.id;
        await deleteUpdate(id);
        return res.status(200).json({message:"Deleted Update successfully"})
    } catch (err){
        return res.status(500).json({message: `Not able to delete error : ${err.message}`})
    }
}

module.exports ={getUpdatesController, newUpdateController, deleteUpdateController}