import { useState, useEffect } from "react";
import { useLang } from "../lang/LanguageContext";
import { useLocation } from "react-router";

import Navbar from "../components/HomePage/navbar.jsx";
import MainSection from "../components/HomePage/MainSection.jsx";
import AboutMe from "../components/HomePage/AboutMe.jsx";
import ScrollSpy from "../components/HomePage/ScrollSpy.jsx";
import Projects from "../components/HomePage/Projects.jsx";
import Contacts from "../components/HomePage/Contacts.jsx";

function HomePage() {
  const { t } = useLang();
  
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;

    const id = decodeURIComponent(location.hash.slice(1));

    // небольшая задержка, чтобы секция успела отрисоваться
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [location.hash, location.key]);
  const menuItems = [
    { id: 1, title: t.nav.home, href: "#MainSection" },
    { id: 2, title: t.nav.about, href: "#AboutMe" },
    { id: 3, title: t.nav.projects, href: "#My Projects" },
    { id: 4, title: t.nav.contacts, href: "#Contacts" },
  ];

  const [activeSection, setActiveSection] = useState("MainSection");

  return (
    <>
      <ScrollSpy menuItems={menuItems} setActiveSection={setActiveSection} />
      <Navbar menuItems={menuItems} activeSection={activeSection} />

      <MainSection
        title={t.main.title}
        description={t.main.description}
        buttonText={t.main.contact}
        buttonTextAbout={t.main.about}
      />

      <AboutMe
  title={t.about.title}
  subtitle={t.about.subtitle}
  intro={t.about.intro}
  coreStackTitle={t.about.coreStack}
  experienceTitle={t.about.experience}
  softSkills={t.about.softSkills}
  coreStack={t.about.coreStackList}
  experience={t.about.experienceList}
/>

      <Projects />
      <Contacts />
    </>
  );
}

export default HomePage;