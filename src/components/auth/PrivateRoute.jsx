import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const token = useSelector((state) => state.auth.token);

  // If token is present, allow access
  if (token) {
    return <Outlet />;
  }

  // If not authenticated, redirect to signup
  return <Navigate to="/signup" />;
};

export default PrivateRoute;
