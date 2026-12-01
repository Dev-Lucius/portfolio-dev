import { Container, Row, Col } from "react-bootstrap";
import { CodeSlash, Database, Layers, Server } from "react-bootstrap-icons";
import { TrackVisibility } from "./TrackVisibility";

const HIGHLIGHTS = [
  {
    icon: Server,
    title: "Back-End & APIs",
    description:
      "Estruturação de regras de negócio, integrações e APIs organizadas com foco em clareza e escalabilidade.",
  },
  {
    icon: CodeSlash,
    title: "Front-End com React",
    description:
      "Construção de interfaces responsivas, componentizadas e acessíveis utilizando React, Vite e Bootstrap.",
  },
  {
    icon: Database,
    title: "Bancos de Dados",
    description:
      "Modelagem relacional, consultas eficientes e persistência segura para aplicações web modernas.",
  },
  {
    icon: Layers,
    title: "Arquitetura de Software",
    description:
      "Boas práticas de organização de código, separação de responsabilidades e evolução contínua.",
  },
];

export const About = () => {
  return (
    <section className="about" id="sobre">
      <Container>
        <TrackVisibility>
          {({ isVisible }) => (
            <div className={`about-bx ${isVisible ? "animate__animated animate__fadeIn" : ""}`}>
              <Row className="align-items-center g-4">
                <Col xs={12} lg={5}>
                  <span className="section-tag">Sobre mim</span>
                  <h2>Transformando aprendizado em soluções práticas</h2>
                  <p>
                    Sou <strong>Lucas Oliveira</strong>, estudante de{" "}
                    <strong>Análise e Desenvolvimento de Sistemas</strong>, com foco em
                    desenvolvimento <strong>Back-End</strong>, <strong>Front-End</strong>,
                    bancos de dados e arquitetura de software.
                  </p>
                  <p>
                    Utilizo este portfólio como um espaço vivo de prática e evolução,
                    explorando componentização, responsividade, organização de código e
                    experiência do usuário em projetos acadêmicos e pessoais.
                  </p>
                </Col>
                <Col xs={12} lg={7}>
                  <Row className="g-3">
                    {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
                      <Col key={title} xs={12} sm={6}>
                        <div className="about-card">
                          <div className="about-card-icon">
                            <Icon size={24} aria-hidden="true" />
                          </div>
                          <h3>{title}</h3>
                          <p>{description}</p>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Col>
              </Row>
            </div>
          )}
        </TrackVisibility>
      </Container>
    </section>
  );
};
