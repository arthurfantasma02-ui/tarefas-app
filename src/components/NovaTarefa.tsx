"use client"

import { useState } from "react"

import styles from "./NovaTarefa.module.css"

type Props = {
  onAdicionar: (titulo: string) => void
}

export default function NovaTarefa({ onAdicionar }: Props) {
  const [titulo, setTitulo] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!titulo.trim()) return

    onAdicionar(titulo)
    setTitulo("")
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input 
        className={styles.input}
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Digite uma tarefa"
      />
      <button className={styles.button} type="submit">Adicionar</button>
    </form>
  )
}

export { NovaTarefa }