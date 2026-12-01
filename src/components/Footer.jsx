import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import logo from "../assets/img/logo.svg";
import { SocialLinks } from "./SocialLinks";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState(null);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setNewsletterStatus({
        success: false,
        message: "Informe um e-mail válido para se inscrever.",
      });
      return;
    }

    setNewsletterStatus({
      success: true,
      message: "Inscrição registrada! Obrigado por acompanhar minhas atualizações.",
    });
    setEmail("");
  };

  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col xs={12}>
            <div className="newsletter-bx">
              <Row className="align-items-center">
                <Col lg={12} md={6} xl={5}>
                  <h3>
                    Acompanhe novos projetos
                    <br /> e atualizações do portfólio
                  </h3>
                  {newsletterStatus && (
                    <p className={newsletterStatus.success ? "success" : "danger"}>
                      {newsletterStatus.message}
                    </p>
                  )}
                </Col>
                <Col md={6} xl={7}>
                  <form onSubmit={handleNewsletterSubmit} noValidate>
                    <div className="new-email-bx">
                      <input
                        value={email}
                        type="email"
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Seu endereço de e-mail"
                        aria-label="Seu endereço de e-mail"
                      />
                      <button type="submit">Enviar</button>
                    </div>
                  </form>
                </Col>
              </Row>
            </div>
          </Col>
          <Col xs={12} sm={6}>
            <img src={logo} alt="Logo do portfólio" />
          </Col>
          <Col xs={12} sm={6} className="text-center text-sm-end">
            <SocialLinks />
            <p>© 2026 Lucas Oliveira. Todos os direitos reservados.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
