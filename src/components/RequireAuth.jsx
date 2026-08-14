
import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "./context/Auth";

export const RequireAuth = ({children}) => {
   const {user}   = useContext(AuthContext);
   const location = useLocation();

   if(!user) {

      return (
         <Navigate
            to="/account/login"
            state={{ from: location.pathname }}
            replace
         />
      );
   }

   return children;
}

// age cilo 

// import { useContext } from "react";
// import { Navigate } from "react-router-dom";
// import { AuthContext } from "./context/Auth";

// export const RequireAuth = ({children}) => {
//      const {user} = useContext(AuthContext);

//      if(!user) {
//         return <Navigate to={`/account/login`} />
//      }

//      return children;
// }