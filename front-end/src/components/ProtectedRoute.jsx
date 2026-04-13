import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isLoggedIn = !!sessionStorage.getItem("user"); // or from state/context
  console.log("qwedqw",isLoggedIn)

  if (!isLoggedIn) return <Navigate to="/login" replace />;

  return <Outlet />; // renders child routes
};

export default ProtectedRoute;
