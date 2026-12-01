import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./Form.module.css";
import Button from "./Button.jsx";
import { useLang } from "../lang/LanguageContext";

function Form() {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);
  const { t, lang } = useLang();

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const email = formData.get("email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert(lang === "ru" ? "Неверный email" : "Wrong Email");
      return;
    }

    setIsSending(true);
    setStatus(null);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus({
            type: "success",
            text:
              lang === "ru"
                ? "Сообщение отправлено!"
                : "Message sent successfully!",
          });
          form.reset();
          setIsSending(false);
        },
        (error) => {
          console.error("Error EmailJS:", error);
          setStatus({
            type: "error",
            text:
              lang === "ru"
                ? "Ошибка отправки. Попробуйте позже!"
                : "Send error. Try later!",
          });
          setIsSending(false);
        }
      );
  };

  return (
    <div className={styles.containerForm}>
      <form className={styles.form} ref={formRef} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label>{t.contacts.formTitle}</label>

          <label htmlFor="name">
            {t.contacts.name}
            <input
              className={styles.name}
              id="name"
              name="name"
              type="text"
              placeholder={t.contacts.name}
              required
            />
          </label>

          <label htmlFor="email">
            {t.contacts.email}
            <input
              className={styles.email}
              id="email"
              name="email"
              type="email"
              placeholder={t.contacts.email}
              required
            />
          </label>

          <label htmlFor="textArea">
            {t.contacts.message}
            <textarea
              className={styles.area}
              id="textArea"
              name="message"
              placeholder={t.contacts.message}
              rows="3"
              required
            />
          </label>

          {status && (
            <p
              style={{
                color: status.type === "success" ? "#4caf50" : "#f44336",
                marginTop: "10px",
                textAlign: "center",
                fontSize: "14px",
              }}
            >
              {status.text}
            </p>
          )}

          <div className={styles.submitButton}>
            <Button
              buttonText={
                isSending
                  ? lang === "ru"
                    ? "Отправка..."
                    : "Sending..."
                  : t.contacts.send
              }
              type="submit"
              disabled={isSending}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default Form;