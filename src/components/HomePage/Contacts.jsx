import Form from "../Form.jsx";
import styles from "./Contacts.module.css";
import Button from "../Button.jsx";
import { useLang } from "../../lang/LanguageContext";

function Contacts() {
  const { t } = useLang();

  return (
    <section id="Contacts" className={styles.contacts}>
      <div className={styles.wrapper}>
        <div className={styles.contactsText}>
          <h1>{t.contacts.title}</h1>
          <h2>{t.contacts.subtitle}</h2>
          <p>{t.contacts.text1}</p>
          <p>{t.contacts.text2}</p>
          <h3>{t.contacts.cta}</h3>
          <div className={styles.btns}>
            <Button buttonText="GitHub" to="https://github.com/dazzxc" />
            <Button buttonText="Telegram" link="https://t.me/hell_session" />
          </div>
        </div>
        <Form />
      </div>
    </section>
  );
}

export default Contacts;