const {Router} = require("express");
const placementRouter = Router();
const {getPlacementsController,getPlacementByIdController, newPlacementController, deletePlacementController} = require("../controllers/placementController");
const {checkAuthenticated, checkTeacher, checkAdmin} = require("../middleware/auth");

placementRouter.get("/",checkAuthenticated, getPlacementsController);
placementRouter.get("/:id",checkAuthenticated, getPlacementByIdController);
placementRouter.post('/',checkTeacher, newPlacementController);
placementRouter.delete("/:id", checkAdmin, deletePlacementController);

module.exports = placementRouter