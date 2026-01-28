import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [setLocation]);

  const isAuthenticated = localStorage.getItem("isAuthenticated");

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
