import { Colaborador } from "@/types/colaborador";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TIPO_COLORS, STATUS_COLORS } from "@/lib/constants";
import { User } from "lucide-react";

interface ColaboradorCardProps {
  colaborador: Colaborador;
  onClick: () => void;
}

export function ColaboradorCard({ colaborador, onClick }: ColaboradorCardProps) {
  const tipoColor = colaborador.tipo ? TIPO_COLORS[colaborador.tipo] : "bg-muted";
  const statusColor = colaborador.status ? STATUS_COLORS[colaborador.status] : "bg-muted";

  return (
    <Card
      className="group cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] animate-scale-in"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex flex-col items-center text-center space-y-3">
          {/* Photo */}
          <div className="relative">
            {colaborador.foto_url ? (
              <img
                src={colaborador.foto_url}
                alt={colaborador.nome}
                className="w-20 h-20 rounded-full object-cover border-2 border-border"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center border-2 border-border">
                <User className="w-10 h-10 text-muted-foreground" />
              </div>
            )}
            {/* Tipo indicator */}
            <div
              className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${tipoColor} border-2 border-card`}
            />
          </div>

          {/* Info */}
          <div className="space-y-1 w-full">
            <h3 className="font-semibold text-foreground truncate">{colaborador.nome}</h3>
            <p className="text-sm text-muted-foreground truncate">{colaborador.cargo || "Sem cargo"}</p>
            <p className="text-xs text-muted-foreground">{colaborador.matricula}</p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-1 justify-center">
            {colaborador.tipo && (
              <Badge variant="outline" className="text-xs">
                {colaborador.tipo}
              </Badge>
            )}
            {colaborador.status && (
              <Badge
                variant="secondary"
                className={`text-xs text-primary-foreground ${statusColor}`}
              >
                {colaborador.status}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
