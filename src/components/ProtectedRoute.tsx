import { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: ReactNode;
}

// TODO: Implementar lógica real de autenticação
// Por enquanto, assumimos que o usuário está autenticado
const isAuthenticated = () => {
  // Verificar se existe token de autenticação no localStorage
  const token = localStorage.getItem("auth_token");
  return !!token || true; // Por enquanto, sempre retorna true para desenvolvimento
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
