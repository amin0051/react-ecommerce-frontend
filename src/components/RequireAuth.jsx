import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "./context/Auth";

export const RequireAuth = ({children}) => {

   const { user } = useContext(AuthContext);
   const location = useLocation();

   if (!user) {
      return (
         <Navigate
            to="/account/login"
            state={{ from: location.pathname }}
            replace
         />
      );
   }

   if (user.role !== 'customer') {

      toast.error(
         "You are not authorized to access this area. Please try again.",
         {
               toastId: "unauthorized"
         }
      );

      return <Navigate to="/account/login" replace />;

   }
   
   return children;
}
