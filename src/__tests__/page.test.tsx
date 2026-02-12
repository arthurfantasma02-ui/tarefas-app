import { render, screen } from "@testing-library/react"
import Page from "@/app/page"

describe("Page", () => {
  it("deve renderizar a lista de tarefas iniciais", async () => {
    const PageComponent = await Page()
    render(PageComponent)

    expect(screen.getByText("Lista de Tarefas")).toBeInTheDocument()
    expect(screen.getByText("Estudar Next.js")).toBeInTheDocument()
    expect(screen.getByText("Aprender testes")).toBeInTheDocument()
  })
})
