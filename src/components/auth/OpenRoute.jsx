// This will prevent authenticated users from accessing this route

import { useSelector } from "react-redux";
import { Navigate } from "react-router";
// import { toast } from "react-hot-toast";


function OpenRoute({ children }) {
  const { token } = useSelector((state) => state.auth);
  const userType = useSelector((state) => state.auth.userType);

  

    if (!userType) {
      return <Navigate to={"/"} />;
    }

  if (!token) {
    return children;
  } else {
    return <Navigate to={"/community"} />;
  }
}

export default OpenRoute;
