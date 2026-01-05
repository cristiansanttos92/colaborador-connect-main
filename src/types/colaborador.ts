export interface Colaborador {
  id: string;
  nome: string;
  matricula: string;
  setor: string | null;
  cargo: string | null;
  tipo: string | null;
  status: string | null;
  foto_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface ColaboradorFormData {
  nome: string;
  matricula: string;
  setor: string;
  cargo: string;
  tipo: string;
  status: string;
  foto?: File;
}
