import { type ReactElement } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "../components/ui/button";
import { useAuth } from "../hooks/use-auth";

export const HomePage = (): ReactElement => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    logout();
    toast.success("Sessão encerrada.");
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
      <div className="space-y-6 text-center">
        <p className="text-3xl font-semibold capitalize">
          bem vindo{user ? `, ${user.name}` : ""}
        </p>
        <Button onClick={handleLogout} variant="secondary">
          Sair
        </Button>
      </div>
    </div>
  );
};
