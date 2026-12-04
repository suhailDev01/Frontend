import { createContext, useState } from "react";

 export const Auth = createContext();
  export const AuthProvider = ({children}) =>{
    const [registerdUsers, setRegisteredUsers]= useState([]);
    const [loggedInUser, setLoggedInUser] = useState(null)
      console.log("AuthProvider is running!");
    console.log("registered User->", registerdUsers)
    console.log("Logged In User->", loggedInUser)
    return (
        <Auth.Provider value={{registerdUsers,
         setRegisteredUsers,
          loggedInUser,
           setLoggedInUser}}>
            {children}
        </Auth.Provider>
    );
};