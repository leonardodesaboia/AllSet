import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, User } from "lucide-react";

type StatusType =
  | "aguardando_orcamentos"
  | "orcamentos_recebidos"
  | "aguardando_confirmacao"
  | "agendado"
  | "em_andamento"
  | "concluido"
  | "cancelado";

interface CardPedidoProps {
  id: string;
  serviceName: string;
  status: StatusType;
  createdAt: string;
  scheduledDate?: string;
  location?: string;
  professionalName?: string;
  professionalAvatar?: string;
  price?: number;
  isExpress?: boolean;
  userType: "cliente" | "profissional";
}

export const CardPedido = ({
  id,
  serviceName,
  status,
  createdAt,
  scheduledDate,
  location,
  professionalName,
  price,
  isExpress,
  userType,
}: CardPedidoProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{serviceName}</CardTitle>
            <CardDescription className="flex items-center gap-2">
              {isExpress && (
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                  Express
                </span>
              )}
              <span>Criado em {new Date(createdAt).toLocaleDateString()}</span>
            </CardDescription>
          </div>
          <StatusBadge status={status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Informações do pedido */}
        <div className="space-y-2 text-sm">
          {scheduledDate && (
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>{new Date(scheduledDate).toLocaleDateString()} às {new Date(scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          )}

          {location && (
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          )}

          {professionalName && (
            <div className="flex items-center gap-2 text-gray-600">
              <User className="h-4 w-4" />
              <span>{professionalName}</span>
            </div>
          )}

          {price && (
            <div className="text-lg font-bold text-foreground">
              R$ {price.toFixed(2)}
            </div>
          )}
        </div>

        {/* Ações */}
        <div className="flex gap-2 pt-2">
          <Button
            asChild
            variant="default"
            size="sm"
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            <Link to={`/app/${userType}/pedidos/${id}`}>Ver Detalhes</Link>
          </Button>

          {status === "orcamentos_recebidos" && userType === "cliente" && (
            <Button asChild variant="outline" size="sm" className="flex-1">
              <Link to={`/app/cliente/pedidos/${id}/orcamentos`}>
                Ver Orçamentos
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
