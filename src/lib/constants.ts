export const SETORES = [
  "Loja",
  "Frios",
  "Hortfrut",
  "Fatiados",
  "Açougue",
  "Padaria",
  "Cafeteria",
  "Frente de Caixa",
  "Cadastro",
  "Depósito",
  "RM",
  "Trocas",
  "Cartazista",
  "Conferente de Datas",
  "Estoquista",
  "Cartão",
  "Prevenção de Perdas",
  "Manutenção",
  "E-commerce",
  "Refeitório",
  "Apoio à Gerência",
  "Assistente Administrativo",
  "RH",
  "Gerente",
  "Supervisor Administrativo",
  "Supervisor Operacional",
] as const;

export const TIPOS = ["Líder", "Apoio", "Colaborador"] as const;

export const STATUS_OPTIONS = ["Ativo", "Inativo", "Férias", "Afastado"] as const;

export const TIPO_COLORS: Record<string, string> = {
  "Líder": "bg-tipo-lider",
  "Apoio": "bg-tipo-apoio",
  "Colaborador": "bg-tipo-colaborador",
};

export const STATUS_COLORS: Record<string, string> = {
  "Ativo": "bg-status-ativo",
  "Inativo": "bg-status-inativo",
  "Férias": "bg-status-ferias",
  "Afastado": "bg-status-afastado",
};

export type Setor = typeof SETORES[number];
export type Tipo = typeof TIPOS[number];
export type Status = typeof STATUS_OPTIONS[number];
