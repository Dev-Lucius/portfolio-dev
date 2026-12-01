import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import contactImg from "../assets/img/contact-img.svg";
import { TrackVisibility } from "./TrackVisibility";

const INITIAL_FORM_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

export const Contact = () => {
  const [formDetails, setFormDetails] = useState(INITIAL_FORM_STATE);
  const [buttonText, setButtonText] = useState("Enviar");
  const [status, setStatus] = useState(null);

  const onFormUpdate = (field, value) => {
    setFormDetails((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formDetails.firstName.trim() ||
      !formDetails.email.trim() ||
      !formDetails.message.trim()
    ) {
      setStatus({
        success: false,
        message: "Por favor, preencha ao menos nome, e-mail e mensagem.",
      });
      return;
    }

    setButtonText("Enviando...");
    setStatus({
      success: true,
      message:
        "Mensagem validada! Conecte um serviço de envio (como EmailJS ou Formspree) ou entre em contato pelo GitHub.",
    });
    setFormDetails(INITIAL_FORM_STATE);
    setButtonText("Enviar");
  };

  return (
    <section className="contact" id="contato">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => (
                <img
                  className={isVisible ? "animate__animated animate__zoomIn" : ""}
                  src={contactImg}
                  alt="Ilustração da seção de contato"
                />
              )}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Entre em Contato</h2>
                  <form onSubmit={handleSubmit} noValidate>
                    <Row>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="text"
                          value={formDetails.firstName}
                          placeholder="Nome"
                          aria-label="Nome"
                          onChange={(e) => onFormUpdate("firstName", e.target.value)}
                        />
                      </Col>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="text"
                          value={formDetails.lastName}
                          placeholder="Sobrenome"
                          aria-label="Sobrenome"
                          onChange={(e) => onFormUpdate("lastName", e.target.value)}
                        />
                      </Col>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="email"
                          value={formDetails.email}
                          placeholder="E-mail"
                          aria-label="E-mail"
                          onChange={(e) => onFormUpdate("email", e.target.value)}
                        />
                      </Col>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="tel"
                          value={formDetails.phone}
                          placeholder="Telefone"
                          aria-label="Telefone"
                          onChange={(e) => onFormUpdate("phone", e.target.value)}
                        />
                      </Col>
                      <Col xs={12} className="px-1">
                        <textarea
                          rows={6}
                          value={formDetails.message}
                          placeholder="Mensagem"
                          aria-label="Mensagem"
                          onChange={(e) => onFormUpdate("message", e.target.value)}
                        />
                        <button type="submit">
                          <span>{buttonText}</span>
                        </button>
                      </Col>
                      {status && (
                        <Col xs={12} className="mt-3">
                          <p className={status.success ? "success" : "danger"}>
                            {status.message}
                          </p>
                        </Col>
                      )}
                    </Row>
                  </form>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
