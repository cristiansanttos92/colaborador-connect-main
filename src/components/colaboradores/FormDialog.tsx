import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ColaboradorForm } from "./ColaboradorForm";
import { Colaborador, ColaboradorFormData } from "@/types/colaborador";

interface FormDialogProps {
  open: boolean;
  onClose: () => void;
  colaborador?: Colaborador;
  onSubmit: (data: ColaboradorFormData) => void;
  isLoading?: boolean;
}

export function FormDialog({
  open,
  onClose,
  colaborador,
  onSubmit,
  isLoading,
}: FormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {colaborador ? "Editar Colaborador" : "Novo Colaborador"}
          </DialogTitle>
        </DialogHeader>
        <ColaboradorForm
          colaborador={colaborador}
          onSubmit={onSubmit}
          onCancel={onClose}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
}
