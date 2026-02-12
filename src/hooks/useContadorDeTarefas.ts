import { useMemo } from "react";

export type Tarefa = {
  id: number;
  titulo: string;
};

export function useContadorDeTarefas(tarefas: Tarefa[]) {
  const total = useMemo(() => {
    return tarefas.length;
  }, [tarefas]);

  return total;
}