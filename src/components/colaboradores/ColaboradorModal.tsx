import { Colaborador } from "@/types/colaborador";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TIPO_COLORS, STATUS_COLORS } from "@/lib/constants";
import { User, Pencil, Trash2, Calendar, Building2, Briefcase } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface ColaboradorModalProps {
  colaborador: Colaborador | null;
  open: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function ColaboradorModal({
  colaborador,
  open,
  onClose,
  onEdit,
  onDelete,
}: ColaboradorModalProps) {
  if (!colaborador) return null;

  const tipoColor = colaborador.tipo ? TIPO_COLORS[colaborador.tipo] : "bg-muted";
  const statusColor = colaborador.status ? STATUS_COLORS[colaborador.status] : "bg-muted";
  const createdAt = colaborador.created_at ? new Date(colaborador.created_at) : null;
  const createdAtValid = createdAt instanceof Date && !isNaN(createdAt.getTime());

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Detalhes do Colaborador</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center text-center space-y-4">
          {/* Photo */}
          <div className="relative">
            {colaborador.foto_url ? (
              <img
                src={colaborador.foto_url}
                alt={colaborador.nome}
                className="w-32 h-32 rounded-full object-cover border-4 border-border"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center border-4 border-border">
                <User className="w-16 h-16 text-muted-foreground" />
              </div>
            )}
            <div
              className={`absolute bottom-1 right-1 w-6 h-6 rounded-full ${tipoColor} border-2 border-card`}
            />
          </div>

          {/* Name and badges */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">{colaborador.nome}</h2>
            <p className="text-muted-foreground">{colaborador.matricula}</p>
            <div className="flex gap-2 justify-center">
              {colaborador.tipo && (
                <Badge variant="outline">{colaborador.tipo}</Badge>
              )}
              {colaborador.status && (
                <Badge className={`text-primary-foreground ${statusColor}`}>
                  {colaborador.status}
                </Badge>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="w-full space-y-3 text-left bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Setor</p>
                <p className="font-medium">{colaborador.setor || "-"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Cargo</p>
                <p className="font-medium">{colaborador.cargo || "-"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Cadastrado em</p>
                <p className="font-medium">
                  {createdAtValid
                    ? format(createdAt as Date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })
                    : '-'}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 w-full">
            <Button variant="outline" className="flex-1" onClick={onEdit}>
              <Pencil className="w-4 h-4 mr-2" />
              Editar
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              onClick={onDelete}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Excluir
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
