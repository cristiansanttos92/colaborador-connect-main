import { Colaborador } from "@/types/colaborador";
import { TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TIPO_COLORS, STATUS_COLORS } from "@/lib/constants";
import { User, Eye, Pencil, Trash2 } from "lucide-react";

interface ColaboradorListItemProps {
  colaborador: Colaborador;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function ColaboradorListItem({
  colaborador,
  onView,
  onEdit,
  onDelete,
}: ColaboradorListItemProps) {
  const tipoColor = colaborador.tipo ? TIPO_COLORS[colaborador.tipo] : "bg-muted";
  const statusColor = colaborador.status ? STATUS_COLORS[colaborador.status] : "bg-muted";

  return (
    <TableRow className="animate-fade-in">
      <TableCell>
        <div className="flex items-center gap-3">
          {colaborador.foto_url ? (
            <img
              src={colaborador.foto_url}
              alt={colaborador.nome}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <User className="w-5 h-5 text-muted-foreground" />
            </div>
          )}
          <div>
            <p className="font-medium text-foreground">{colaborador.nome}</p>
            <p className="text-sm text-muted-foreground">{colaborador.matricula}</p>
          </div>
        </div>
      </TableCell>
      <TableCell>{colaborador.setor || "-"}</TableCell>
      <TableCell>{colaborador.cargo || "-"}</TableCell>
      <TableCell>
        {colaborador.tipo && (
          <div className="flex items-center gap-2">
            <div className={`w-2.5 h-2.5 rounded-full ${tipoColor}`} />
            <span>{colaborador.tipo}</span>
          </div>
        )}
      </TableCell>
      <TableCell>
        {colaborador.status && (
          <Badge
            variant="secondary"
            className={`text-primary-foreground ${statusColor}`}
          >
            {colaborador.status}
          </Badge>
        )}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={onView}>
            <Eye className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onEdit}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onDelete} className="text-destructive hover:text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
