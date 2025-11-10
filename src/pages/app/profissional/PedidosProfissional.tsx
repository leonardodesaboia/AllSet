import { useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardPedido } from "@/components/app/CardPedido";
import { CardOportunidade } from "@/components/app/CardOportunidade";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// Mock data
const mockNovasOportunidades = [
  {
    id: "1",
    titulo: "Instalação Elétrica Completa",
    categoria: "Elétrica",
    descricao:
      "Preciso instalar tomadas e interruptores em uma casa nova. São 5 cômodos no total.",
    createdAt: "2025-11-10T09:00:00",
    urgencia: "semana" as const,
    location: "Av. Paulista, 1000 - São Paulo, SP",
    orcamentoEstimado: 500,
  },
  {
    id: "2",
    titulo: "Aula de Inglês - Preparação para TOEFL",
    categoria: "Aulas",
    descricao:
      "Procuro professor experiente para aulas de inglês focadas em preparação para TOEFL. Preciso atingir pontuação mínima de 90.",
    createdAt: "2025-11-10T08:30:00",
    urgencia: "urgente" as const,
    location: "Online",
  },
];

const mockServicosAgendados = [
  {
    id: "3",
    serviceName: "Faxina Completa - 3 Quartos",
    status: "agendado" as const,
    createdAt: "2025-11-08T14:00:00",
    scheduledDate: "2025-11-13T09:00:00",
    location: "Rua das Acácias, 456 - São Paulo, SP",
    price: 180.0,
    isExpress: true,
  },
];

const mockHistorico = [
  {
    id: "4",
    serviceName: "Pintura de Quarto",
    status: "concluido" as const,
    createdAt: "2025-10-20T10:00:00",
    scheduledDate: "2025-10-25T08:00:00",
    location: "Rua das Flores, 789 - São Paulo, SP",
    price: 350.0,
    isExpress: false,
  },
];

const PedidosProfissional = () => {
  const [loading] = useState(false);
  const [activeTab, setActiveTab] = useState("oportunidades");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedOportunidade, setSelectedOportunidade] = useState<string>("");
  const [orcamentoValor, setOrcamentoValor] = useState("");
  const [orcamentoMensagem, setOrcamentoMensagem] = useState("");
  const [tempoEstimado, setTempoEstimado] = useState("");
  const { toast } = useToast();

  const handleEnviarOrcamento = (id: string) => {
    setSelectedOportunidade(id);
    setDialogOpen(true);
  };

  const handleSubmitOrcamento = () => {
    if (!orcamentoValor || !orcamentoMensagem || !tempoEstimado) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }

    // TODO: Integrar com API
    toast({
      title: "Orçamento enviado!",
      description: "O cliente será notificado e você receberá resposta em breve.",
    });

    setDialogOpen(false);
    setOrcamentoValor("");
    setOrcamentoMensagem("");
    setTempoEstimado("");
  };

  return (
    <AppLayout userType="profissional">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Meus Serviços</h1>
          <p className="text-gray-600 mt-1">
            Gerencie suas oportunidades e serviços agendados
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="oportunidades">Novas Oportunidades</TabsTrigger>
            <TabsTrigger value="agendados">Agendados</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          {/* Novas Oportunidades */}
          <TabsContent value="oportunidades" className="space-y-4 mt-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>Dica:</strong> Responda rapidamente às oportunidades
                para aumentar suas chances de ser contratado. Clientes preferem
                profissionais responsivos!
              </p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : mockNovasOportunidades.length > 0 ? (
              <div className="grid gap-4">
                {mockNovasOportunidades.map((oportunidade) => (
                  <CardOportunidade
                    key={oportunidade.id}
                    {...oportunidade}
                    onEnviarOrcamento={handleEnviarOrcamento}
                  />
                ))}
              </div>
            ) : (
              <Alert>
                <AlertDescription>
                  Não há novas oportunidades no momento. Continue verificando
                  para encontrar novos projetos!
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>

          {/* Serviços Agendados */}
          <TabsContent value="agendados" className="space-y-4 mt-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : mockServicosAgendados.length > 0 ? (
              <div className="grid gap-4">
                {mockServicosAgendados.map((pedido) => (
                  <CardPedido
                    key={pedido.id}
                    {...pedido}
                    userType="profissional"
                  />
                ))}
              </div>
            ) : (
              <Alert>
                <AlertDescription>
                  Você não tem serviços agendados no momento.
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
            ) : mockHistorico.length > 0 ? (
              <div className="grid gap-4">
                {mockHistorico.map((pedido) => (
                  <CardPedido
                    key={pedido.id}
                    {...pedido}
                    userType="profissional"
                  />
                ))}
              </div>
            ) : (
              <Alert>
                <AlertDescription>
                  Você ainda não tem histórico de serviços.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Modal de Enviar Orçamento */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Enviar Orçamento</DialogTitle>
            <DialogDescription>
              Preencha os detalhes do seu orçamento para este projeto. Seja
              claro e profissional.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="valor">
                Valor do Orçamento <span className="text-red-500">*</span>
              </Label>
              <Input
                id="valor"
                type="number"
                placeholder="R$ 0,00"
                value={orcamentoValor}
                onChange={(e) => setOrcamentoValor(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tempo">
                Tempo Estimado <span className="text-red-500">*</span>
              </Label>
              <Input
                id="tempo"
                placeholder="Ex: 2 dias, 1 semana, etc."
                value={tempoEstimado}
                onChange={(e) => setTempoEstimado(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mensagem">
                Mensagem para o Cliente <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="mensagem"
                placeholder="Descreva brevemente como você pretende realizar o serviço..."
                value={orcamentoMensagem}
                onChange={(e) => setOrcamentoMensagem(e.target.value)}
                rows={5}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancelar
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90"
              onClick={handleSubmitOrcamento}
            >
              Enviar Orçamento
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default PedidosProfissional;
