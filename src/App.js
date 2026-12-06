import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { createGlobalStyle } from "styled-components";
import Header from "./component/Organisms/Header";
import HeroSection from "./component/Templates/HeroSection";
import AboutSection from "./component/Templates/AboutSection.jsx";
import SkillsSection from "./component/Templates/SkillsSection";
import ProjectsSection from "./component/Templates/ProjectsSection";
import ContactSection from "./component/Templates/ContactSection";
import Footer from "./component/Organisms/Footer";

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Pretendard', 'Noto Sans KR', sans-serif;
    background-color: #ffffff;
    color: #18181b;
    line-height: 1.6;
    font-size: 16px;
    scroll-behavior: smooth;
  }

  html { scroll-behavior: smooth; scroll-padding-top: 90px; }
  section { scroll-margin-top: 12px; }
  button, input { font: inherit; }
  button, a { -webkit-tap-highlight-color: transparent; }
  :focus-visible { outline: 3px solid #a21caf; outline-offset: 5px; }
  section:focus, main:focus { outline: none; }
  ::selection { background: #dbeafe; color: #0f172a; }
  .skip-link { position: fixed; top: 10px; left: 16px; z-index: 2000; padding: 12px 20px; background: white; border-radius: 8px; transform: translateY(-160%); }
  .skip-link:focus { transform: translateY(0); }
  .back-top { position: fixed; bottom: 24px; right: 24px; z-index: 900; width: 48px; height: 48px; display: grid; place-items: center; border: 1px solid #cbd5e1; border-radius: 50%; background: white; color: #a21caf; box-shadow: 0 4px 20px #0f172a18; transition: transform .2s; }
  .back-top:hover { transform: translateY(-4px); }
  @media (max-width: 480px) {
    .back-top { bottom: 16px; right: 16px; }
    section > div { padding-left: 1.25rem; padding-right: 1.25rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    html, body { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  }
  a { color: inherit; text-decoration: none; }
`;

function App() {
  const [projectFilter, setProjectFilter] = useState("all");

  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyle />
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection setProjectFilter={setProjectFilter} />
        <ProjectsSection projectFilter={projectFilter} setProjectFilter={setProjectFilter} />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
      <a className="back-top" href="#hero" aria-label="맨 위로 이동">↑</a>
    </MotionConfig>
  );
}

export default App;
