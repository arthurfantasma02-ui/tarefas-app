import { getTarefas } from "@/data/tarefas"
import { TarefasContainer } from "@/components/TarefasContainer"
import styles from "./page.module.css"

export default async function Page() {
  const tarefasIniciais = await getTarefas()

  return (
    <main>
      <h1 className={styles.h1}>Lista de Tarefas</h1>
      <TarefasContainer tarefasIniciais={tarefasIniciais} />
    </main>
  )
}
