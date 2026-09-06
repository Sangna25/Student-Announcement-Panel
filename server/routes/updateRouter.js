const {Router} = require("express");
const updateRouter = Router();
const {getUpdatesController, newUpdateController, deleteUpdateController} = require("../controllers/updatesController");
const {checkAuthenticated, checkTeacher, checkAdmin} = require("../middleware/auth");

updateRouter.get("/", checkAuthenticated, getUpdatesController);
updateRouter.post("/", checkTeacher, newUpdateController);
updateRouter.delete("/:id", checkAdmin, deleteUpdateController);

module.exports =updateRouter