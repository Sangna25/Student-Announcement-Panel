import { createContext, useContext } from "react";
import { useState, useEffect } from "react";

const AuthContext = createContext();
// all pages can use user so no prop drilling 
//makes react remember the user too like a bridge to passport
export function AuthProvider({children}){
    const [user, setUser] = useState(null);

    //saves user that can be shared to all the pages
   const login = (userData) => {
  setUser(userData);
};
// logout
 const logout = async () => {
  await fetch("http://localhost:8080/auth/logout", {
    method: "DELETE",
    credentials: "include",
  });

  setUser(null);
};
    

    // this fixes the refreshes problem, even after refreshing remembers 
    useEffect(() => {
  async function fetchCurrentUser() {
    try {
      const response = await fetch("http://localhost:8080/auth/me", {
        credentials: "include",
      });

      //restores the user auto so user doesnt have to login
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        setUser(null); //if not logged in
      }
    } catch (err) {
      console.error(err);
    }
  }

  fetchCurrentUser();
}, []);

    return (
        //Without the below, createContext() exists, but no component receives the values.
        <AuthContext.Provider value={{user,login,logout, setUser}}>
            {children}
        </AuthContext.Provider>
    )
}
//sutom hook
export function useAuth(){
    return useContext(AuthContext);
}