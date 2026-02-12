"use client"

import { useState } from "react"
import NovaTarefa from "./NovaTarefa"
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas"
import styles from "./TarefasContainer.module.css"

type Tarefa = {
  id: number
  titulo: string
}

type Props = {
  tarefasIniciais: Tarefa[]
}

export default function TarefasContainer({ tarefasIniciais }: Props) {
  const [tarefas, setTarefas] = useState(tarefasIniciais)

  function adicionarTarefa(nova: Tarefa) {
    setTarefas((prev) => [...prev, nova])
  }

  function handleAdicionarTarefa(titulo: string) {
    const novaTarefa: Tarefa = {
      id: Date.now(),
      titulo,
    }
    adicionarTarefa(novaTarefa)
  }

  console.log("Tarefas:", tarefas)


  const total = useContadorDeTarefas(tarefas)

  return (
    <div>
     

      <NovaTarefa onAdicionar={handleAdicionarTarefa} />

      <ul>
        {tarefas.map((tarefa) => (
          <li className={styles.li} key={tarefa.id}>{tarefa.titulo}</li>
        ))}
         <p className={styles.p}>Total de tarefas: {total}</p>
      </ul>
    </div>
  )
}

export { TarefasContainer }