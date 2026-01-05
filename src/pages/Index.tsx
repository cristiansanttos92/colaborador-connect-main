import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useColaboradores,
  useCreateColaborador,
  useUpdateColaborador,
  useDeleteColaborador,
} from "@/hooks/useColaboradores";
import { ColaboradorCard } from "@/components/colaboradores/ColaboradorCard";
import { ColaboradorListItem } from "@/components/colaboradores/ColaboradorListItem";
import { ColaboradorFilters } from "@/components/colaboradores/ColaboradorFilters";
import { ColaboradorModal } from "@/components/colaboradores/ColaboradorModal";
import { FormDialog } from "@/components/colaboradores/FormDialog";
import { DeleteConfirmDialog } from "@/components/colaboradores/DeleteConfirmDialog";
import { Colaborador, ColaboradorFormData } from "@/types/colaborador";
import { Plus, Users } from "lucide-react";

const Index = () => {
  const { data: colaboradores, isLoading, error } = useColaboradores();
  const createMutation = useCreateColaborador();
  const updateMutation = useUpdateColaborador();
  const deleteMutation = useDeleteColaborador();

  // View state
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filter state
  const [search, setSearch] = useState("");
  const [setorFilter, setSetorFilter] = useState("all");
  const [tipoFilter, setTipoFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Modal state
  const [selectedColaborador, setSelectedColaborador] = useState<Colaborador | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingColaborador, setEditingColaborador] = useState<Colaborador | undefined>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingColaborador, setDeletingColaborador] = useState<Colaborador | null>(null);

  const hasActiveFilters = search !== "" || setorFilter !== "all" || tipoFilter !== "all" || statusFilter !== "all";

  const filteredColaboradores = useMemo(() => {
    if (!colaboradores) return [];

    return colaboradores.filter((c) => {
      const matchesSearch =
        search === "" ||
        c.nome.toLowerCase().includes(search.toLowerCase()) ||
        c.matricula.toLowerCase().includes(search.toLowerCase());

      const matchesSetor = setorFilter === "all" || c.setor === setorFilter;
      const matchesTipo = tipoFilter === "all" || c.tipo === tipoFilter;
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;

      return matchesSearch && matchesSetor && matchesTipo && matchesStatus;
    });
  }, [colaboradores, search, setorFilter, tipoFilter, statusFilter]);

  const clearFilters = () => {
    setSearch("");
    setSetorFilter("all");
    setTipoFilter("all");
    setStatusFilter("all");
  };

  const handleViewColaborador = (colaborador: Colaborador) => {
    setSelectedColaborador(colaborador);
    setViewModalOpen(true);
  };

  const handleEditColaborador = (colaborador: Colaborador) => {
    setEditingColaborador(colaborador);
    setFormModalOpen(true);
    setViewModalOpen(false);
  };

  const handleDeleteClick = (colaborador: Colaborador) => {
    setDeletingColaborador(colaborador);
    setDeleteDialogOpen(true);
    setViewModalOpen(false);
  };

  const handleCreateSubmit = (data: ColaboradorFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setFormModalOpen(false);
      },
    });
  };

  const handleUpdateSubmit = (data: ColaboradorFormData) => {
    if (!editingColaborador) return;

    updateMutation.mutate(
      {
        id: editingColaborador.id,
        formData: data,
        oldFotoUrl: editingColaborador.foto_url,
      },
      {
        onSuccess: () => {
          setFormModalOpen(false);
          setEditingColaborador(undefined);
        },
      }
    );
  };

  const handleDeleteConfirm = () => {
    if (!deletingColaborador) return;

    deleteMutation.mutate(
      {
        id: deletingColaborador.id,
        fotoUrl: deletingColaborador.foto_url,
      },
      {
        onSuccess: () => {
          setDeleteDialogOpen(false);
          setDeletingColaborador(null);
        },
      }
    );
  };

  const handleNewColaborador = () => {
    setEditingColaborador(undefined);
    setFormModalOpen(true);
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-destructive text-lg">Erro ao carregar colaboradores</p>
          <p className="text-muted-foreground">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Portal de Colaboradores</h1>
                <p className="text-sm text-muted-foreground">
                  {colaboradores?.length || 0} colaboradores cadastrados
                </p>
              </div>
            </div>
            <Button onClick={handleNewColaborador}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Colaborador
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        {/* Filters */}
        <div className="mb-6">
          <ColaboradorFilters
            search={search}
            onSearchChange={setSearch}
            setor={setorFilter}
            onSetorChange={setSetorFilter}
            tipo={tipoFilter}
            onTipoChange={setTipoFilter}
            status={statusFilter}
            onStatusChange={setStatusFilter}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-lg" />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredColaboradores.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-1">
              {hasActiveFilters ? "Nenhum resultado encontrado" : "Nenhum colaborador cadastrado"}
            </h3>
            <p className="text-muted-foreground mb-4">
              {hasActiveFilters
                ? "Tente ajustar os filtros de busca"
                : "Comece adicionando o primeiro colaborador"}
            </p>
            {!hasActiveFilters && (
              <Button onClick={handleNewColaborador}>
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Colaborador
              </Button>
            )}
          </div>
        )}

        {/* Grid View */}
        {!isLoading && viewMode === "grid" && filteredColaboradores.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredColaboradores.map((colaborador) => (
              <ColaboradorCard
                key={colaborador.id}
                colaborador={colaborador}
                onClick={() => handleViewColaborador(colaborador)}
              />
            ))}
          </div>
        )}

        {/* List View */}
        {!isLoading && viewMode === "list" && filteredColaboradores.length > 0 && (
          <div className="bg-card rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Colaborador</TableHead>
                  <TableHead>Setor</TableHead>
                  <TableHead>Cargo</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[120px]">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredColaboradores.map((colaborador) => (
                  <ColaboradorListItem
                    key={colaborador.id}
                    colaborador={colaborador}
                    onView={() => handleViewColaborador(colaborador)}
                    onEdit={() => handleEditColaborador(colaborador)}
                    onDelete={() => handleDeleteClick(colaborador)}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>

      {/* Modals */}
      <ColaboradorModal
        colaborador={selectedColaborador}
        open={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        onEdit={() => selectedColaborador && handleEditColaborador(selectedColaborador)}
        onDelete={() => selectedColaborador && handleDeleteClick(selectedColaborador)}
      />

      <FormDialog
        open={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingColaborador(undefined);
        }}
        colaborador={editingColaborador}
        onSubmit={editingColaborador ? handleUpdateSubmit : handleCreateSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setDeletingColaborador(null);
        }}
        onConfirm={handleDeleteConfirm}
        colaboradorName={deletingColaborador?.nome || ""}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
};

export default Index;
