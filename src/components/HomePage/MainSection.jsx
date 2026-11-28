import styles from './MainSection.module.css'
import Button from "../Button.jsx";
import photo from "../../assets/me.jpg"; 

const MainSection = ({ title, description, buttonText, buttonTextAbout }) => {
  return (
    <section id="MainSection" className={styles.section}>
      <div className={styles.textBlock}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        <div className={styles.buttonsRow}>
          <Button
            link="#Contacts"
            buttonText={buttonText}
          />
          <Button
            link="#AboutMe"
            buttonText={buttonTextAbout}
          />
        </div>
      </div>

      <div className={styles.visualBlock}>
        <div className={styles.photoFrame}>
          <div className={styles.photoGlow} />
          <div className={styles.photoInner}>
            <img
              src={photo}
              alt="Artem Dudarev"
              className={styles.photo}
            />
          </div>
          <div className={styles.photoAccent} />
        </div>
      </div>
    </section>
  );
};

export default MainSection;