import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      loginWithRedirect({
        appState: {
          returnTo: location.pathname,
        },
      });
    }
  }, [isAuthenticated, isLoading, loginWithRedirect, location]);

  if (isLoading || !isAuthenticated) {
    return <p style={{ padding: "24px" }}>Redirigiendo al login...</p>;
  }

  return children;
}