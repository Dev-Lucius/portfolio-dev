import { Col } from "react-bootstrap";
import { Github, Image } from "react-bootstrap-icons";

const GITHUB_PROFILE_URL = "https://github.com/Dev-Lucius";

export const ProjectCard = ({
  title,
  description,
  imgUrl = null,
  repoUrl = GITHUB_PROFILE_URL,
}) => {
  return (
    <Col xs={12} sm={6} md={4} className="mb-4 d-flex">
      <article className="project-card">
        <div className="proj-imgbx">
          {imgUrl ? (
            <img src={imgUrl} alt={`Print do projeto ${title}`} />
          ) : (
            <div className="proj-screenshot-placeholder">
              <Image size={38} aria-hidden="true" />
              <span>Espaço reservado para print do projeto</span>
            </div>
          )}
          <div className="proj-txtx">
            <h4>{title}</h4>
            <span>{description}</span>
          </div>
        </div>
        <div className="proj-card-footer">
          <h4>{title}</h4>
          <p>{description}</p>
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className="proj-github-link"
          >
            <Github size={18} aria-hidden="true" />
            <span>Repositório no GitHub</span>
          </a>
        </div>
      </article>
    </Col>
  );
};
