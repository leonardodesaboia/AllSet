import { useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardPedido } from "@/components/app/CardPedido";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Mock data - substituir por chamada de API real
const mockPedidosAtivos = [
  {
    id: "1",
    serviceName: "Faxina Completa - 2 Quartos",
    status: "agendado" as const,
    createdAt: "2025-11-08T10:00:00",
    scheduledDate: "2025-11-12T14:00:00",
    location: "Rua das Flores, 123 - São Paulo, SP",
    professionalName: "Maria Silva",
    price: 150.0,
    isExpress: true,
  },
  {
    id: "2",
    serviceName: "Instalação Elétrica",
    status: "orcamentos_recebidos" as const,
    createdAt: "2025-11-09T15:30:00",
    location: "Av. Paulista, 1000 - São Paulo, SP",
    isExpress: false,
  },
  {
    id: "3",
    serviceName: "Aula de Inglês - Particular",
    status: "aguardando_orcamentos" as const,
    createdAt: "2025-11-10T09:00:00",
    location: "Online",
    isExpress: false,
  },
];

const mockPedidosHistorico = [
  {
    id: "4",
    serviceName: "Conserto de Encanamento",
    status: "concluido" as const,
    createdAt: "2025-10-15T11:00:00",
    scheduledDate: "2025-10-20T10:00:00",
    location: "Rua das Flores, 123 - São Paulo, SP",
    professionalName: "João Costa",
    price: 200.0,
    isExpress: false,
  },
  {
    id: "5",
    serviceName: "Manicure em Casa",
    status: "concluido" as const,
    createdAt: "2025-10-10T14:00:00",
    scheduledDate: "2025-10-12T16:00:00",
    location: "Rua das Flores, 123 - São Paulo, SP",
    professionalName: "Ana Paula",
    price: 80.0,
    isExpress: true,
  },
];

const PedidosCliente = () => {
  const [loading] = useState(false);
  const [activeTab, setActiveTab] = useState("ativos");

  return (
    <AppLayout userType="cliente">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Meus Pedidos</h1>
            <p className="text-gray-600 mt-1">
              Acompanhe seus serviços e solicite novos profissionais
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="ativos">Pedidos Ativos</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          {/* Pedidos Ativos */}
          <TabsContent value="ativos" className="space-y-4 mt-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : mockPedidosAtivos.length > 0 ? (
              <div className="grid gap-4">
                {mockPedidosAtivos.map((pedido) => (
                  <CardPedido
                    key={pedido.id}
                    {...pedido}
                    userType="cliente"
                  />
                ))}
              </div>
            ) : (
              <Alert>
                <AlertDescription>
                  Você não tem pedidos ativos no momento. Clique no botão "[+]
                  Novo Pedido" para solicitar um serviço.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>

          {/* Histórico */}
          <TabsContent value="historico" className="space-y-4 mt-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : mockPedidosHistorico.length > 0 ? (
              <div className="grid gap-4">
                {mockPedidosHistorico.map((pedido) => (
                  <CardPedido
                    key={pedido.id}
                    {...pedido}
                    userType="cliente"
                  />
                ))}
              </div>
            ) : (
              <Alert>
                <AlertDescription>
                  Você ainda não tem histórico de pedidos.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Action Button - Novo Pedido */}
      <Link to="/app/cliente/pedidos/novo">
        <Button
          size="lg"
          className="fixed bottom-8 right-8 h-14 px-6 shadow-lg bg-primary hover:bg-primary/90 text-white rounded-full"
        >
          <Plus className="h-5 w-5 mr-2" />
          Novo Pedido
        </Button>
      </Link>
    </AppLayout>
  );
};

export default PedidosCliente;
