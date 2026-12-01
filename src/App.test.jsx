import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App.jsx";

describe("Portfólio Pessoal", () => {
  test("renderiza todas as seções principais em português", () => {
    render(<App />);

    expect(screen.getByText(/Bem-vindo ao meu Portfólio/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Transformando aprendizado em soluções práticas/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /^Skills$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /^Projetos$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Formação Acadêmica & Cursos/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Entre em Contato/i })).toBeInTheDocument();
  });

  test("exibe espaço reservado para prints e links para o repositório no GitHub abaixo dos cards", () => {
    render(<App />);

    const placeholders = screen.getAllByText(/Espaço reservado para print do projeto/i);
    expect(placeholders.length).toBeGreaterThan(0);

    const repoLinks = screen.getAllByRole("link", { name: /Repositório no GitHub/i });
    expect(repoLinks.length).toBeGreaterThan(0);
    repoLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", expect.stringContaining("https://github.com/Dev-Lucius"));
    });
  });

  test("valida campos obrigatórios do formulário de contato", () => {
    render(<App />);

    const submitButtons = screen.getAllByRole("button", { name: /Enviar/i });
    fireEvent.click(submitButtons[0]);

    expect(
      screen.getByText(/Por favor, preencha ao menos nome, e-mail e mensagem/i)
    ).toBeInTheDocument();
  });
});
