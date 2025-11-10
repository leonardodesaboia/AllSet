import { useLocation } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

const Pagamentos = () => {
  const location = useLocation();
  const userType = location.pathname.includes("cliente") ? "cliente" : "profissional";

  return (
    <AppLayout userType={userType}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Pagamentos</h1>
          <p className="text-gray-600 mt-1">
            Gerencie suas transações e métodos de pagamento
          </p>
        </div>

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Funcionalidade em desenvolvimento. Em breve você poderá gerenciar
            todos os seus pagamentos por aqui.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Histórico de Transações</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-center py-8">
              Nenhuma transação registrada ainda.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Pagamentos;
