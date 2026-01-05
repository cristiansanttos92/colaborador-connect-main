import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Colaborador, ColaboradorFormData } from "@/types/colaborador";
import { toast } from "sonner";

const API_BASE = ((import.meta.env.VITE_API_BASE_URL ?? '/api') as string).replace(/\/$/, '');


export function useColaboradores() {
  return useQuery<Colaborador[]>({
    queryKey: ["colaboradores"],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/listar_colaboradores.php`);
      if (!res.ok) throw new Error("Erro ao buscar colaboradores");
      return res.json();
    },
  });
}

// apenas as funções create/update modificadas
export function useCreateColaborador() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (formData: ColaboradorFormData) => {
      const f = new FormData();
      f.append("nome", formData.nome);
      f.append("matricula", formData.matricula);
      f.append("setor", formData.setor ?? "");
      f.append("cargo", formData.cargo ?? "");
      f.append("tipo", formData.tipo ?? "");
      f.append("status", formData.status ?? "");
      if (formData.foto) f.append("foto", formData.foto);

      const res = await fetch(`${API_BASE}/salvar_colaborador.php`, {
        method: "POST",
        body: f,
      });
      if (!res.ok) throw new Error("Erro ao salvar colaborador");
      return res.json();
    },
    onSuccess: () => { qc.invalidateQueries(["colaboradores"]); toast.success("Colaborador cadastrado!"); },
    onError: (e: any) => toast.error(e.message || "Erro"),
  });
}

export function useUpdateColaborador() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: ColaboradorFormData }) => {
      const f = new FormData();
      f.append("id", id);
      f.append("nome", formData.nome);
      f.append("matricula", formData.matricula);
      f.append("setor", formData.setor ?? "");
      f.append("cargo", formData.cargo ?? "");
      f.append("tipo", formData.tipo ?? "");
      f.append("status", formData.status ?? "");
      if (formData.foto) f.append("foto", formData.foto);

      const res = await fetch(`${API_BASE}/atualizar_colaborador.php`, {
        method: "POST",
        body: f,
      });
      if (!res.ok) throw new Error("Erro ao atualizar colaborador");
      return res.json();
    },
    onSuccess: () => { qc.invalidateQueries(["colaboradores"]); toast.success("Atualizado!"); },
    onError: (e: any) => toast.error(e.message || "Erro"),
  });
}

export function useDeleteColaborador() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      const res = await fetch(`${API_BASE}/excluir_colaborador.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error("Erro ao excluir colaborador");
      return res.json();
    },
    onSuccess: () => { qc.invalidateQueries(["colaboradores"]); toast.success("Excluído!"); },
    onError: (e: any) => toast.error(e.message || "Erro"),
  });
}
