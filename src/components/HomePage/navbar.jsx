import { useState, useEffect } from "react";
import logo from "../../assets/lp.png";
import styles from "./navbar.module.css";

const Navbar = ({ menuItems, activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);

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

  const menuList = menuItems.map((item) => {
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

      <div
        className={`${styles.mobileOverlay} ${isOpen ? styles.mobileOverlayVisible : ""}`}
        onClick={closeMenu}
      />
      <ul className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ""}`}>
        {menuList}
      </ul>
    </nav>
  );
};

export default Navbar;