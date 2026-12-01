import { useState, useEffect } from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import logo from "../assets/img/logo.svg";
import { SocialLinks } from "./SocialLinks";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "sobre", label: "Sobre mim", href: "#sobre" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projetos", label: "Projetos", href: "#projetos" },
  { id: "formacao", label: "Formação", href: "#formacao" },
];

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleConnectClick = () => {
    setActiveLink("contato");
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Navbar expand="lg" className={scrolled ? "scrolled" : ""}>
      <Container>
        <Navbar.Brand href="#home" onClick={() => setActiveLink("home")}>
          <img src={logo} alt="Logo do portfólio" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav">
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {NAV_ITEMS.map((item) => (
              <Nav.Link
                key={item.id}
                href={item.href}
                className={activeLink === item.id ? "active navbar-link" : "navbar-link"}
                onClick={() => setActiveLink(item.id)}
              >
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
          <span className="navbar-text">
            <SocialLinks />
            <button type="button" className="vvd" onClick={handleConnectClick}>
              <span>Vamos conversar</span>
            </button>
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
