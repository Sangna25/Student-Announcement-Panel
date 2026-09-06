const {Router} = require("express");
const adminRouter = Router();

const {allUsersController, updateUserController, deleteUserController, getUserController} = require("../controllers/adminController");
const {checkAdmin} = require("../middleware/auth");

adminRouter.get("/",checkAdmin, allUsersController);
adminRouter.put('/:id', checkAdmin, updateUserController);
adminRouter.delete("/:id", checkAdmin, deleteUserController);
adminRouter.get("/:id", checkAdmin, getUserController);
module.exports = adminRouter;