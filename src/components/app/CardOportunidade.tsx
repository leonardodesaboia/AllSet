import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, DollarSign, Clock } from "lucide-react";

interface CardOportunidadeProps {
  id: string;
  titulo: string;
  categoria: string;
  descricao: string;
  createdAt: string;
  urgencia: "urgente" | "semana" | "mes" | "flexivel";
  location: string;
  orcamentoEstimado?: number;
  onEnviarOrcamento: (id: string) => void;
}

const urgenciaConfig = {
  urgente: { label: "Urgente (1-3 dias)", color: "bg-red-100 text-red-800" },
  semana: { label: "Nesta semana", color: "bg-yellow-100 text-yellow-800" },
  mes: { label: "Neste mês", color: "bg-blue-100 text-blue-800" },
  flexivel: { label: "Flexível", color: "bg-gray-100 text-gray-800" },
};

export const CardOportunidade = ({
  id,
  titulo,
  categoria,
  descricao,
  createdAt,
  urgencia,
  location,
  orcamentoEstimado,
  onEnviarOrcamento,
}: CardOportunidadeProps) => {
  const urgenciaInfo = urgenciaConfig[urgencia];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg">{titulo}</CardTitle>
            <Badge variant="outline" className="ml-2">
              {categoria}
            </Badge>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2">{descricao}</p>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Informações */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="h-4 w-4" />
            <span className={urgenciaInfo.color + " px-2 py-0.5 rounded text-xs"}>
              {urgenciaInfo.label}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>Publicado em {new Date(createdAt).toLocaleDateString()}</span>
          </div>

          {orcamentoEstimado && (
            <div className="flex items-center gap-2 text-gray-600">
              <DollarSign className="h-4 w-4" />
              <span>
                Orçamento estimado: R$ {orcamentoEstimado.toFixed(2)}
              </span>
            </div>
          )}
        </div>

        {/* Botão de Ação */}
        <Button
          className="w-full bg-primary hover:bg-primary/90"
          onClick={() => onEnviarOrcamento(id)}
        >
          Enviar Orçamento
        </Button>
      </CardContent>
    </Card>
  );
};
