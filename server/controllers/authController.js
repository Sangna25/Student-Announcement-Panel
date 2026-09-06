const bcrypt = require("bcryptjs");
const passport = require("passport");
const { createUser } = require("../db/queries");

const studentRegisterController = async (req, res) => {
  try {
    const { first_name, last_name, username, password, semester, division } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await createUser(
      first_name,
      last_name,
      username,
      hashedPassword,
      "student",
      semester,
      division
    );

    return res.status(201).json({ message: "Student registered successfully" });
  } catch (err) {
    return res.status(500).json({
      message: `Registration failed: ${err.message}`,
    });
  }
};

const teacherRegisterController = async (req, res) => {
  try {
    const { first_name, last_name, username, password,teacherSecret } = req.body;

      if (teacherSecret !== process.env.TEACHER_SECRET) {
      return res.status(401).json({ message: "Invalid teacher secret" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    await createUser(
      first_name,
      last_name,
      username,
      hashedPassword,
      "teacher",
      null,
      null
    );
    return res.status(201).json({
        message: "Teacher registered successfully",
        });
    

  } catch (err) {
    return res.status(500).json({
      message: `Registration failed: ${err.message}`,
    });
  }
};

const authenticateLogin = (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({
        message: info?.message || "Invalid username or password",
      });
    }

    req.logIn(user, (err) => {
      if (err) return next(err);
      next();
    });
  })(req, res, next);
};


const loginController = (req, res) => {
    const {password, ...user} = req.user; 
  return res.status(200).json({
    message :"Login Success",
    user 
   })
}

const logoutController = (req, res, next) =>{
    req.logout((err) =>{
        if(err){
            return next(err)
        }
        return res.status(200).json({message :"Log Out success"})
    })
}

const getCurrentUser = (req, res) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Not logged in",
    });
  }

  const { password, ...user } = req.user;

  return res.status(200).json({ user });
};

module.exports={studentRegisterController, teacherRegisterController,authenticateLogin, loginController, logoutController, getCurrentUser}