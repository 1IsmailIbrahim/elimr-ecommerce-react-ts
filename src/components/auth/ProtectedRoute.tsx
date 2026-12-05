import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSession } from "@/lib/session";

interface IProps {
  allow: "guest" | "customer" | "admin";
  children: ReactNode;
}

const ProtectedRoute = ({ allow, children }: IProps) => {
  const { isLoggedIn, isAdmin, isCustomer } = useSession();
  const location = useLocation();

  if (allow === "guest" && isLoggedIn) return <Navigate to={isAdmin ? "/dashboard" : "/"} replace />;
  if (allow === "customer" && !isCustomer) {
    return isAdmin ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (allow === "admin" && !isAdmin) return <Navigate to={isLoggedIn ? "/" : "/login"} replace />;

  return children;
};

export default ProtectedRoute;
