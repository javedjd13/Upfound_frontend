import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import {toast} from "react-hot-toast"

const PrivateRoute = () => {
  const token = useSelector((state) => state.auth.token);
  const userProfile = useSelector((state)=> state.profile.userProfile);

  // If token is present, allow access
  if (token && userProfile) {
    return <Outlet />;
  }else if(token && !userProfile){

    return <Navigate to="/create-profile1"/>
  }

  // If not authenticated, redirect to signup
  return <Navigate to="/" />;
};

export default PrivateRoute;
