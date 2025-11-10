import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Star,
  Clock,
  Shield,
  CheckCircle,
  MessageSquare,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

// Mock data - orçamentos recebidos
const mockOrcamentos = [
  {
    id: "1",
    profissionalId: "2",
    profissionalName: "João Costa",
    profissionalAvatar: "",
    rating: 4.8,
    reviewCount: 89,
    completedJobs: 156,
    valor: 850.0,
    tempoEstimado: "3 dias",
    mensagem:
      "Olá! Tenho 15 anos de experiência em instalações elétricas. Analisei seu projeto e posso realizar todo o trabalho com materiais de primeira linha. O prazo de 3 dias já inclui testes de segurança. Estou disponível para iniciar na próxima semana. Qualquer dúvida, estou à disposição!",
    enviadoEm: "2025-11-09T14:30:00",
    verified: true,
  },
  {
    id: "2",
    profissionalId: "7",
    profissionalName: "Pedro Almeida",
    profissionalAvatar: "",
    rating: 4.6,
    reviewCount: 45,
    completedJobs: 78,
    valor: 720.0,
    tempoEstimado: "4 dias",
    mensagem:
      "Bom dia! Sou eletricista certificado e posso atender seu projeto. Trabalho com todas as normas de segurança e ofereço garantia de 90 dias. O prazo de 4 dias me permite fazer um trabalho bem caprichado.",
    enviadoEm: "2025-11-09T16:00:00",
    verified: true,
  },
  {
    id: "3",
    profissionalId: "8",
    profissionalName: "Ricardo Santos",
    profissionalAvatar: "",
    rating: 4.9,
    reviewCount: 112,
    completedJobs: 203,
    valor: 950.0,
    tempoEstimado: "2 dias",
    mensagem:
      "Boa tarde! Sou especialista em instalações elétricas residenciais com certificação CREA. Meu orçamento inclui todos os materiais premium e garantia de 1 ano. Posso iniciar amanhã mesmo se necessário. Tenho disponibilidade total.",
    enviadoEm: "2025-11-09T10:15:00",
    verified: true,
  },
];

const OrcamentosRecebidos = () => {
  const { pedidoId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedOrcamento, setSelectedOrcamento] = useState<string | null>(
    null
  );
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAceitarOrcamento = (orcamentoId: string) => {
    setSelectedOrcamento(orcamentoId);
    setDialogOpen(true);
  };

  const handleConfirmarAceite = () => {
    toast({
      title: "Orçamento aceito!",
      description:
        "O profissional foi notificado. O pagamento será processado via escrow e retido até a conclusão do serviço.",
    });
    setDialogOpen(false);
    setTimeout(() => {
      navigate("/app/cliente/pedidos");
    }, 2000);
  };

  const sortedOrcamentos = [...mockOrcamentos].sort((a, b) => a.valor - b.valor);

  return (
    <AppLayout userType="cliente">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/app/cliente/pedidos")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">
                Orçamentos Recebidos
              </h1>
              <span className="text-xs font-semibold px-3 py-1 bg-green-100 text-green-800 rounded-full">
                SERVIÇO SOB DEMANDA
              </span>
            </div>
            <p className="text-gray-600 mt-1">
              Pedido #{pedidoId} - Compare perfis, avaliações e escolha o melhor profissional
            </p>
          </div>
        </div>

        {/* Info sobre o processo */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-semibold text-sm text-gray-900 mb-1">
                Como funciona o pagamento seguro:
              </p>
              <p className="text-sm text-gray-700">
                Ao aceitar um orçamento, o valor será cobrado e{" "}
                <strong>retido pela All Set (escrow)</strong>. O dinheiro só é
                liberado ao profissional após você confirmar a conclusão do
                serviço. Se houver qualquer problema, nossa{" "}
                <strong>Garantia All Set</strong> cobre você.
              </p>
            </div>
          </div>
        </div>

        {/* Contador de orçamentos */}
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            {mockOrcamentos.length} orçamento
            {mockOrcamentos.length > 1 ? "s" : ""} recebido
            {mockOrcamentos.length > 1 ? "s" : ""}
          </p>
          <p className="text-sm text-gray-500">
            Ordenado por: Menor preço
          </p>
        </div>

        {/* Lista de Orçamentos */}
        <div className="space-y-4">
          {sortedOrcamentos.map((orcamento, index) => {
            const initials = orcamento.profissionalName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2);

            const isMelhorCustoBeneficio = index === 1; // Segundo mais barato com boa avaliação

            return (
              <Card
                key={orcamento.id}
                className={`relative ${
                  isMelhorCustoBeneficio ? "border-2 border-primary" : ""
                }`}
              >
                {isMelhorCustoBeneficio && (
                  <div className="absolute -top-3 left-4">
                    <Badge className="bg-primary">
                      ⭐ Melhor Custo-Benefício
                    </Badge>
                  </div>
                )}

                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    {/* Info do Profissional */}
                    <div className="flex items-start gap-4 flex-1">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={orcamento.profissionalAvatar} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                          {initials}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold">
                            {orcamento.profissionalName}
                          </h3>
                          {orcamento.verified && (
                            <CheckCircle
                              className="h-5 w-5 text-primary"
                              title="Verificado"
                            />
                          )}
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">
                              {orcamento.rating.toFixed(1)}
                            </span>
                            <span>({orcamento.reviewCount})</span>
                          </div>
                          <span>•</span>
                          <span>{orcamento.completedJobs} trabalhos</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span>Tempo estimado: {orcamento.tempoEstimado}</span>
                        </div>
                      </div>
                    </div>

                    {/* Valor */}
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary">
                        R$ {orcamento.valor.toFixed(2)}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Enviado{" "}
                        {new Date(orcamento.enviadoEm).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Mensagem */}
                  <div>
                    <p className="text-sm font-semibold mb-2">Mensagem:</p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {orcamento.mensagem}
                    </p>
                  </div>

                  {/* Ações */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      asChild
                      variant="outline"
                      className="flex-1"
                    >
                      <a
                        href={`/profissionais/${orcamento.profissionalId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver Perfil Completo
                      </a>
                    </Button>

                    <Button
                      variant="outline"
                      className="gap-2"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Conversar
                    </Button>

                    <Button
                      className="bg-primary hover:bg-primary/90 gap-2"
                      onClick={() => handleAceitarOrcamento(orcamento.id)}
                    >
                      <CheckCircle className="h-4 w-4" />
                      Aceitar Orçamento
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Dialog de Confirmação */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Aceite do Orçamento</DialogTitle>
            <DialogDescription>
              Você está prestes a aceitar este orçamento. O pagamento será
              processado e o valor ficará retido pela All Set (escrow) até a
              conclusão do serviço.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 my-4">
            <p className="text-sm text-gray-700">
              <strong>Garantia All Set:</strong>
              <br />• Pagamento retido até você aprovar o serviço
              <br />• Suporte 24/7 em caso de problemas
              <br />• Reembolso integral se o serviço não for realizado
              <br />• Mediação em caso de disputas
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancelar
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90"
              onClick={handleConfirmarAceite}
            >
              Confirmar e Pagar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
};

export default OrcamentosRecebidos;
