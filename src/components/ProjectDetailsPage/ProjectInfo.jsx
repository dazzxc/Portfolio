import styles from "./ProjectInfo.module.css";
import Button from "../Button.jsx";
import { useLang } from "../../lang/LanguageContext";

function ProjectInfo({ project }) {
  const { t, lang } = useLang();

  return (
    <div className={styles.info}>
      <span className={styles.label}>{t.projectPage.label}</span>

      <h1 className={styles.title}>{project.title}</h1>

      <p className={styles.description}>{project.description[lang]}</p>

      <div className={styles.tags}>
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className={styles.actions}>
        <Button buttonText={t.projectPage.back} to="/#My Projects" />

        {project.link && (
          <Button link={project.link} buttonText={t.projectPage.view} />
        )}
      </div>
    </div>
  );
}

export default ProjectInfo;