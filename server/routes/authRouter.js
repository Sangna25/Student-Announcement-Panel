const {Router} = require("express");
const authRouter = Router();
const {studentRegisterController, teacherRegisterController,authenticateLogin, loginController, logoutController, getCurrentUser} = require("../controllers/authController");

authRouter.post("/register/student", studentRegisterController);
authRouter.post("/register/teacher", teacherRegisterController);
authRouter.post("/login", authenticateLogin,loginController);
authRouter.delete("/logout", logoutController);
authRouter.get("/me", getCurrentUser);


module.exports = authRouter