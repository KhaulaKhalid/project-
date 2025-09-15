import { Navigate } from "react-router";
import Home from "../Pages/Home";



const ProtectedRoutes = ({children}) => {
      const userData = localStorage?.getItem ("userData");
     if (!userData) 
     {return  <Navigate to="/" replace />}

  return <Home> {children} </Home>
   
}

export default ProtectedRoutes;
