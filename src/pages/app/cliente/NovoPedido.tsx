import { useNavigate } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Shield, CheckCircle2, ArrowLeft } from "lucide-react";

const NovoPedido = () => {
  const navigate = useNavigate();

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
            <h1 className="text-3xl font-bold text-foreground">Novo Pedido</h1>
            <p className="text-gray-600 mt-1">
              Dois caminhos, uma solução: escolha entre praticidade ou confiança total
            </p>
          </div>
        </div>

        {/* Explicação do Modelo Híbrido */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-4">
          <h3 className="font-semibold text-lg mb-2">Como funciona a All Set?</h3>
          <p className="text-gray-700 mb-3">
            Oferecemos dois fluxos de contratação para resolver o déficit de confiança e a falta de praticidade no mercado de serviços:
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-semibold text-primary">⚡ Serviços Express:</span> Para o dia-a-dia. Preço fixo, agendamento instantâneo, profissionais Elite verificados.
            </div>
            <div>
              <span className="font-semibold text-primary">🛡️ Serviços Sob Demanda:</span> Para projetos importantes. Compare orçamentos, escolha seu profissional, pagamento seguro com garantia.
            </div>
          </div>
        </div>

        {/* Escolha do Tipo de Serviço */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {/* Serviços Express */}
          <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-primary cursor-pointer">
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                  <Clock className="h-7 w-7 text-primary-foreground" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full">
                  PRATICIDADE
                </span>
              </div>
              <CardTitle className="text-2xl">Serviços Express</CardTitle>
              <CardDescription className="text-base">
                <strong>Inspirado em: Parafuzo</strong><br />
                Para serviços padronizáveis do dia-a-dia: faxina, manicure, cuidadora por hora.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="bg-gray-50 p-3 rounded-lg mb-3">
                <p className="text-sm font-semibold mb-1">Como funciona:</p>
                <p className="text-xs text-gray-600">
                  1. Selecione o serviço<br />
                  2. Personalize (ex: apartamento 2 quartos)<br />
                  3. Veja o preço fixo instantâneo<br />
                  4. Agende no calendário<br />
                  5. A plataforma aloca um profissional Elite
                </p>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Preço fixo</strong> calculado na hora
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Agendamento instantâneo</strong> em poucos cliques
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Profissionais Elite</strong> verificados e alta avaliação
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Zero complicação</strong> - você não escolhe, nós alocamos
                  </span>
                </li>
              </ul>

              <Button
                className="w-full bg-primary hover:bg-primary/90 mt-4"
                size="lg"
                onClick={() => navigate("/app/cliente/pedidos/novo/express")}
              >
                Escolher Express
              </Button>
            </CardContent>
          </Card>

          {/* Serviços Sob Demanda */}
          <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-primary cursor-pointer">
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-full bg-foreground flex items-center justify-center">
                  <Shield className="h-7 w-7 text-background" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-green-100 text-green-800 rounded-full">
                  CONFIANÇA
                </span>
              </div>
              <CardTitle className="text-2xl">Serviços Sob Demanda</CardTitle>
              <CardDescription className="text-base">
                <strong>Inspirado em: Triider</strong><br />
                Para serviços complexos e de alta confiança: reformas, aulas especializadas, babá mensalista.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="bg-gray-50 p-3 rounded-lg mb-3">
                <p className="text-sm font-semibold mb-1">Como funciona:</p>
                <p className="text-xs text-gray-600">
                  1. Poste seu projeto (descrição, fotos, quando precisa)<br />
                  2. Profissionais verificados enviam orçamentos<br />
                  3. Compare perfis, avaliações e negocie<br />
                  4. Escolha o melhor profissional<br />
                  5. Pagamento via escrow com garantia All Set
                </p>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Múltiplos orçamentos</strong> de profissionais verificados
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Você escolhe</strong> comparando perfis e avaliações
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Pagamento seguro</strong> via escrow (retido até conclusão)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    <strong>Garantia All Set</strong> - serviço coberto do início ao fim
                  </span>
                </li>
              </ul>

              <Button
                className="w-full bg-primary hover:bg-primary/90 mt-4"
                size="lg"
                onClick={() =>
                  navigate("/app/cliente/pedidos/novo/sob-demanda")
                }
              >
                Escolher Sob Demanda
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default NovoPedido;
