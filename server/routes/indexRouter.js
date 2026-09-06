//Home page router 

const { Router } = require("express");
const indexRouter = Router();
const { getHomePage } = require("../controllers/indexController");
const { checkAuthenticated } = require("../middleware/auth");

indexRouter.get("/",checkAuthenticated ,getHomePage);

module.exports = indexRouter;