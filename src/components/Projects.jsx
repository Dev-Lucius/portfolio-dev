import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from "../assets/img/color-sharp2.png";
import { TrackVisibility } from "./TrackVisibility";

const GITHUB_PROFILE_URL = "https://github.com/Dev-Lucius";

// Para exibir o print de um projeto, importe a imagem de src/assets/img/ e informe em `imgUrl`.
const PROJECTS = [
  {
    title: "Portfólio Pessoal",
    description: "Front-End • React, Vite & Bootstrap",
    category: "frontend",
    imgUrl: null,
    repoUrl: "https://github.com/Dev-Lucius/portfolio-dev",
  },
  {
    title: "API REST & Persistência",
    description: "Back-End • Arquitetura em Camadas & Banco de Dados",
    category: "backend",
    imgUrl: null,
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    title: "Interface Web Responsiva",
    description: "Front-End • HTML5, CSS3 & Componentização",
    category: "frontend",
    imgUrl: null,
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    title: "Sistema Acadêmico",
    description: "Back-End • Modelagem Relacional & Regras de Negócio",
    category: "backend",
    imgUrl: null,
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    title: "Dashboard de Estudos",
    description: "Front-End • React Hooks & Gerenciamento de Estado",
    category: "frontend",
    imgUrl: null,
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    title: "Serviço de Autenticação",
    description: "Back-End • Validação, Segurança & Rotas REST",
    category: "backend",
    imgUrl: null,
    repoUrl: GITHUB_PROFILE_URL,
  },
];

const renderProjectGrid = (items) => (
  <Row>
    {items.map((project) => (
      <ProjectCard key={project.title} {...project} />
    ))}
  </Row>
);

export const Projects = () => {
  const frontendProjects = PROJECTS.filter((p) => p.category === "frontend");
  const backendProjects = PROJECTS.filter((p) => p.category === "backend");

  return (
    <section className="project" id="projetos">
      <Container>
        <Row>
          <Col xs={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projetos</h2>
                  <p>
                    Principais projetos desenvolvidos durante meus estudos e práticas em
                    Front-End, Back-End e bancos de dados, com link direto para o meu
                    repositório no GitHub.
                  </p>
                  <Tab.Container id="projects-tabs" defaultActiveKey="first">
                    <Nav
                      variant="pills"
                      className="nav-pills mb-5 justify-content-center align-items-center"
                      id="pills-tab"
                    >
                      <Nav.Item>
                        <Nav.Link eventKey="first">Todos</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second">Front-End</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="third">Back-End</Nav.Link>
                      </Nav.Item>
                    </Nav>
                    <Tab.Content
                      id="slideInUp"
                      className={isVisible ? "animate__animated animate__slideInUp" : ""}
                    >
                      <Tab.Pane eventKey="first">{renderProjectGrid(PROJECTS)}</Tab.Pane>
                      <Tab.Pane eventKey="second">
                        {renderProjectGrid(frontendProjects)}
                      </Tab.Pane>
                      <Tab.Pane eventKey="third">
                        {renderProjectGrid(backendProjects)}
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img
        className="background-image-right"
        src={colorSharp2}
        alt=""
        aria-hidden="true"
      />
    </section>
  );
};
