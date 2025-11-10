import { Badge } from "@/components/ui/badge";

type StatusType =
  | "aguardando_orcamentos"
  | "orcamentos_recebidos"
  | "aguardando_confirmacao"
  | "agendado"
  | "em_andamento"
  | "concluido"
  | "cancelado";

interface StatusBadgeProps {
  status: StatusType;
}

const statusConfig: Record<
  StatusType,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  aguardando_orcamentos: {
    label: "Aguardando Orçamentos",
    variant: "secondary",
  },
  orcamentos_recebidos: {
    label: "Orçamentos Recebidos",
    variant: "default",
  },
  aguardando_confirmacao: {
    label: "Aguardando Confirmação",
    variant: "secondary",
  },
  agendado: {
    label: "Agendado",
    variant: "default",
  },
  em_andamento: {
    label: "Em Andamento",
    variant: "default",
  },
  concluido: {
    label: "Concluído",
    variant: "outline",
  },
  cancelado: {
    label: "Cancelado",
    variant: "destructive",
  },
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = statusConfig[status];

  return <Badge variant={config.variant}>{config.label}</Badge>;
};
