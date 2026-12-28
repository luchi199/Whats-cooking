import { Navigate, useLocation } from "react-router";
// import { useAuth } from "../../../hooks/useAuth";

interface ProtectedRouteTypes {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteTypes) {
  //   const { user } = useAuth();
  const user = true;
  const location = useLocation();

  if (!user) {
    // pass the page they wanted so LoginPage can send them back after logging in
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
}
