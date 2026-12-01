import elzhur from "../assets/elzhur.png";
import harryPotter from "../assets/harry-potter.png";
import portfolio from "../assets/portfolio.png";
import Practic from "../assets/Practic.png";

export const projects = [
  {
    id: 1,
    title: "Elzhur",
    img: elzhur,
    technologies: ["HTML", "JS", "CSS"],
    link: "https://github.com/mygames5/EduX-E-diary",
    text: {
      en: "Educational platform interface built with React.",
      ru: "Интерфейс образовательной платформы на React.",
    },
    description: {
      en: "An educational platform interface built with React. The project focuses on a clear layout, reusable components and convenient navigation.",
      ru: "Интерфейс образовательной платформы на React. Акцент на понятной вёрстке, переиспользуемых компонентах и удобной навигации.",
    },
  },
  {
    id: 2,
    title: "Portfolio",
    img: portfolio,
    technologies: ["React", "Vite", "CSS Modules", "JS"],
    link: "",
    text: {
      en: "My personal portfolio website.",
      ru: "Мой личный сайт-портфолио.",
    },
    description: {
      en: "My personal portfolio website built with React and Vite. It demonstrates frontend skills, component architecture and routing.",
      ru: "Личное портфолио на React и Vite. Показывает навыки фронтенда, архитектуру компонентов и роутинг.",
    },
  },
  {
    id: 3,
    title: "Harry Potter site",
    img: harryPotter,
    technologies: ["HTML", "JS", "CSS"],
    link: "https://github.com/dazzxc/Harry-potter-site",
    text: {
      en: "Fan-club site",
      ru: "Фан-сайт",
    },
    description: {
      en: "A fan-club website dedicated to the Harry Potter universe, with a visual interface and thematic content.",
      ru: "Фан-сайт по вселенной Гарри Поттера: визуальный интерфейс и тематический контент.",
    },
  },
  {
    id: 4,
    title: "Compatibility service",
    img: Practic,
    technologies: ["React", "JS", "CSS Modules", "Python", "FastAPI"],
    link: "https://github.com/dazzxc/Practic5",
    text: {
      en: "Scanner for JSON, CSV, XLSX, DB",
      ru: "Сканер для JSON, CSV, XLSX, DB",
    },
    description: {
      en: "A website that reads files and identifies gaps and inconsistencies.",
      ru: "Сайт, который читает файлы и находит пропуски и несоответствия.",
    },
  },
];