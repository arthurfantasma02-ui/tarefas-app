"use client"

import { useState } from "react"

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
    <form onSubmit={handleSubmit}>
      <input
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Digite uma tarefa"
      />
      <button type="submit">Adicionar</button>
    </form>
  )
}

export { NovaTarefa }