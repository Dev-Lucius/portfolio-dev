import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import meter1 from "../assets/img/meter1.svg";
import meter2 from "../assets/img/meter2.svg";
import meter3 from "../assets/img/meter3.svg";
import colorSharp from "../assets/img/color-sharp.png";

const SKILLS = [
  { name: "HTML5, CSS3 & UI Responsiva", image: meter1 },
  { name: "JavaScript & React + Vite", image: meter3 },
  { name: "Desenvolvimento Back-End", image: meter3 },
  { name: "Bancos de Dados", image: meter2 },
  { name: "Arquitetura de Software", image: meter2 },
  { name: "Git & GitHub", image: meter1 },
];

export const Skills = () => {
  return (
    <section className="skill" id="skills">
      <Container>
        <Row>
          <Col xs={12}>
            <div className="skill-bx">
              <h2>Skills</h2>
              <p>
                Tecnologias, linguagens e fundamentos que venho aplicando e aprofundando
                nos meus estudos em Análise e Desenvolvimento de Sistemas e projetos práticos.
              </p>
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3200, disableOnInteraction: false }}
                loop
                spaceBetween={24}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  576: { slidesPerView: 2 },
                  992: { slidesPerView: 3 },
                }}
                className="skill-slider"
              >
                {SKILLS.map((skill) => (
                  <SwiperSlide key={skill.name}>
                    <div className="item">
                      <img src={skill.image} alt={`Nível em ${skill.name}`} />
                      <h5>{skill.name}</h5>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </Col>
        </Row>
      </Container>
      <img className="background-image-left" src={colorSharp} alt="" aria-hidden="true" />
    </section>
  );
};
