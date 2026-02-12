import { render, screen, fireEvent } from "@testing-library/react"
import "@testing-library/jest-dom"
import NovaTarefa from "@/components/NovaTarefa"

describe("NovaTarefa", () => {
  it("deve renderizar input e botão", () => {
    render(<NovaTarefa onAdicionar={jest.fn()} />)

    expect(screen.getByPlaceholderText("Digite uma tarefa")).toBeInTheDocument()
    expect(screen.getByText("Adicionar")).toBeInTheDocument()
  })

  it("deve chamar onAdicionar ao enviar tarefa válida", () => {
    const mockAdicionar = jest.fn()

    render(<NovaTarefa onAdicionar={mockAdicionar} />)

    const input = screen.getByPlaceholderText("Digite uma tarefa")
    const botao = screen.getByText("Adicionar")

    fireEvent.change(input, { target: { value: "Nova tarefa" } })
    fireEvent.click(botao)

    expect(mockAdicionar).toHaveBeenCalledTimes(1)
  })

  it("não deve enviar se o input estiver vazio", () => {
    const mockAdicionar = jest.fn()

    render(<NovaTarefa onAdicionar={mockAdicionar} />)

    const botao = screen.getByText("Adicionar")
    fireEvent.click(botao)

    expect(mockAdicionar).not.toHaveBeenCalled()
  })
})
