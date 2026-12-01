import { Container, Row, Col } from "react-bootstrap";
import { Award, Book, Mortarboard } from "react-bootstrap-icons";
import { TrackVisibility } from "./TrackVisibility";

const ACADEMIC_EDUCATION = [
  {
    period: "Em andamento",
    title: "Análise e Desenvolvimento de Sistemas",
    institution: "Graduação Tecnológica",
    description:
      "Formação voltada para engenharia de software, estruturas de dados, desenvolvimento Back-End e Front-End, bancos de dados e arquitetura de sistemas.",
  },
];

const COMPLEMENTARY_COURSES = [
  {
    period: "Contínuo",
    title: "Desenvolvimento Front-End com React & Vite",
    institution: "Estudos Práticos e Projetos",
    description:
      "Componentização, gerenciamento de estado com Hooks, responsividade com Bootstrap/CSS3 e organização moderna de aplicações SPA.",
  },
  {
    period: "Contínuo",
    title: "Back-End, APIs REST & Bancos de Dados",
    institution: "Formação Complementar",
    description:
      "Modelagem relacional, consultas SQL, criação de endpoints RESTful, boas práticas de segurança e arquitetura de software.",
  },
];

export const Education = () => {
  return (
    <section className="education" id="formacao">
      <Container>
        <TrackVisibility>
          {({ isVisible }) => (
            <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
              <div className="education-header">
                <span className="section-tag">Formação</span>
                <h2>Formação Acadêmica & Cursos</h2>
                <p>
                  Base acadêmica e estudos complementares que sustentam minha evolução
                  técnica como desenvolvedor.
                </p>
              </div>
              <Row className="g-4">
                <Col xs={12} lg={6}>
                  <div className="education-group">
                    <h3>
                      <Mortarboard size={24} aria-hidden="true" />
                      <span>Formação Acadêmica</span>
                    </h3>
                    {ACADEMIC_EDUCATION.map((item) => (
                      <div key={item.title} className="education-card">
                        <span className="education-period">{item.period}</span>
                        <h4>{item.title}</h4>
                        <span className="education-institution">{item.institution}</span>
                        <p>{item.description}</p>
                      </div>
                    ))}
                  </div>
                </Col>
                <Col xs={12} lg={6}>
                  <div className="education-group">
                    <h3>
                      <Book size={22} aria-hidden="true" />
                      <span>Cursos & Especializações</span>
                    </h3>
                    <div className="education-list">
                      {COMPLEMENTARY_COURSES.map((course) => (
                        <div key={course.title} className="education-card">
                          <span className="education-period">
                            <Award size={14} aria-hidden="true" /> {course.period}
                          </span>
                          <h4>{course.title}</h4>
                          <span className="education-institution">
                            {course.institution}
                          </span>
                          <p>{course.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          )}
        </TrackVisibility>
      </Container>
    </section>
  );
};
