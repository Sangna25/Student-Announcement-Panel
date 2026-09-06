const LocalStrategy = require('passport-local').Strategy
const bcrypt = require("bcryptjs");

function initialize(passport, getUserByUsername, getUserById){
    const authenticateUser = async(username, password, done) =>{
        try{
              const user = await getUserByUsername(username);
        if(!user){
            return done(null,false,{message:"No user with that username exists"})
        }
            if(await bcrypt.compare(password, user.password)) {
                return done(null, user)
            } else{
                return done(null, false, {message : "Incorrect password"})
            }
        } catch (err){
            done(err)
        }
    }

    passport.use(new LocalStrategy(authenticateUser));
    passport.serializeUser((user, done) => done(null, user.id));
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await getUserById(id);
            done(null, user)
        } catch(err){
            done(err);
        }
    })
}

module.exports = initialize