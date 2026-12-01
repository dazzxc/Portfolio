import { useRef, useState, useEffect } from "react";
import styles from "./Projects.module.css";
import { projects } from "../../data/projects.js";
import Button from "../Button.jsx";
import { useLang } from "../../lang/LanguageContext";

const Card = ({ id, title, text, img, technologies, viewText }) => {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={img} alt={title} />

      <div className={styles.content}>
        <h3>{title}</h3>

        <p>{text}</p>

        {technologies?.length > 0 && (
          <div className={styles.tags}>
            {technologies.map((tech) => (
              <span key={tech} className={styles.tag}>
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className={styles.buttonWrapper}>
          <Button buttonText={viewText} to={`/projects/${id}`} />
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { t, lang } = useLang();
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const onScroll = () => {
      const card = el.querySelector(`.${styles.card}`);
      if (!card) return;
      const gap = 16;
      const cardWidth = card.offsetWidth + gap;
      const index = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.min(Math.max(index, 0), projects.length - 1));
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToIndex = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(`.${styles.card}`);
    if (!card) return;
    const gap = 16;
    el.scrollTo({
      left: index * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section id="My Projects" className={styles.container}>
      <h2>{t.projects.title}</h2>

      <div className={styles.cards} ref={trackRef}>
        {projects.map((project) => (
          <Card
            key={project.id}
            id={project.id}
            title={project.title}
            text={project.text[lang]}
            img={project.img}
            technologies={project.technologies}
            viewText={t.projects.view}
          />
        ))}
      </div>

      <div className={styles.dots}>
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className={`${styles.dot} ${
              index === activeIndex ? styles.dotActive : ""
            }`}
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;