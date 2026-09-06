const { getAllUsers, updateUser, deleteUser, getUserById } = require("../db/queries")

const allUsersController = async(req, res) =>{
    try{
        const users = await getAllUsers();
        return res.status(200).json({users})
    } catch(err){
        return res.status(500).json({message:`${err.message}`})
    }
}

const updateUserController = async(req,res)=>{
    try {
        const {id } = req.params;
        const { first_name, last_name, username, role, semester, division}= req.body;
        await updateUser(id, first_name, last_name, username, role, semester, division);
        return  res.status(200).json({message:"Updated User successfully"})
    } catch(err){
        res.status(500).json({message:`${err.message}`})
    }
}

const deleteUserController = async(req,res)=>{
    try{
        const {id} = req.params;
        await deleteUser(id);
        return res.status(200).json({message:"Deleted user successfully"})
    } catch(err){
        return res.status(500).json({message:`${err.message}`})
    }
    

};

const getUserController = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);

    return res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports={allUsersController, updateUserController, deleteUserController, getUserController}