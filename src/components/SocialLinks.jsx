import { Github } from "react-bootstrap-icons";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";

export const SocialLinks = () => {
  return (
    <div className="social-icon">
      <a href="#contato" aria-label="LinkedIn">
        <img src={navIcon1} alt="LinkedIn" />
      </a>
      <a
        href="https://github.com/Dev-Lucius"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <Github size={18} aria-hidden="true" />
      </a>
      <a href="#contato" aria-label="Instagram">
        <img src={navIcon3} alt="Instagram" />
      </a>
    </div>
  );
};
