import { useState, useEffect } from "react";
import logo from "../../assets/lp.png";
import styles from "./navbar.module.css";
import { useLang } from "../../lang/LanguageContext";

const Navbar = ({ menuItems, activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLang, t } = useLang();

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setIsOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  // пункты меню из переводов (если menuItems приходят снаружи — см. ниже)
  const items = menuItems ?? [
    { id: 1, title: t.nav.home, href: "#MainSection" },
    { id: 2, title: t.nav.about, href: "#AboutMe" },
    { id: 3, title: t.nav.projects, href: "#MyProjects" },
    { id: 4, title: t.nav.contacts, href: "#Contacts" },
  ];

  const menuList = items.map((item) => {
    const sectionId = item.href.substring(1);
    return (
      <li key={item.id}>
        <a
          href={item.href}
          className={activeSection === sectionId ? styles.active : ""}
          onClick={closeMenu}
        >
          {item.title}
        </a>
      </li>
    );
  });

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarLogo}>
        <a href="#MainSection" onClick={closeMenu}>
          <img className={styles.logo} src={logo} alt="logo" />
        </a>
      </div>

      <ul className={styles.navbarMenu}>{menuList}</ul>

      <div className={styles.navbarRight}>
        <button
          className={styles.toggleBtn}
          type="button"
          onClick={toggleLang}
          aria-label="Switch language"
        >
          <span className={lang === "en" ? styles.toggleActive : ""}>EN</span>
          <span className={styles.toggleDivider}>/</span>
          <span className={lang === "ru" ? styles.toggleActive : ""}>RU</span>
        </button>

        <button
          className={`${styles.burger} ${isOpen ? styles.burgerOpen : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`${styles.mobileOverlay} ${
          isOpen ? styles.mobileOverlayVisible : ""
        }`}
        onClick={closeMenu}
      />
      <ul
        className={`${styles.mobileMenu} ${
          isOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        {menuList}
      </ul>
    </nav>
  );
};

export default Navbar;