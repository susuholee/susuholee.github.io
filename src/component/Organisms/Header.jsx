import React, { useState, useEffect } from "react";
import { useRef } from "react";
import styled from "styled-components";
import { FiMenu, FiX } from "react-icons/fi";

const Nav = styled.nav`
  position: fixed; top: 16px; left: 50%; transform: translateX(-50%); width: calc(100% - 40px); max-width: 1184px;
  background: ${({ $scrolled }) => $scrolled ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.88)'};
  backdrop-filter: blur(20px); border: 1px solid #e2e8f0; border-radius: 18px; padding: 10px 0;
  box-shadow: 0 8px 32px #18181b08; z-index: 1000; transition: background .3s, box-shadow .3s;
  @media(max-width: 600px) { top: 10px; width: calc(100% - 24px); }
`;

const NavInner = styled.div`
  display: flex; align-items: center; justify-content: space-between; padding: 0 24px;
  @media(max-width: 600px) { padding: 0 16px; }
`;

const Logo = styled.a`
  font-size: 1.6rem; font-weight: 850; letter-spacing: -.06em; color: #18181b;
`;

const NavMenu = styled.div`
  display: flex; gap: 4px; @media(max-width: 768px) { display: none; }
`;

const NavLink = styled.a`
  font-size: .8rem; font-weight: 600; color: #64748b; padding: 10px 16px; border-radius: 10px;
  transition: background .2s, color .2s;
  &:hover { background: #f1f5f9; color: #18181b; }
  &[aria-current="location"] { background: #18181b; color: #ffffff; }
`;

const MenuButton = styled.button`
  display: none;
  width: 44px;
  height: 44px;
  background: none;
  border: none;
  cursor: pointer;
  color: #3f3f46;

  @media (max-width: 768px) { display: block; }
`;

const MobileMenu = styled.div`
  position: absolute; top: calc(100% + 8px); left: 0; width: 100%; padding: 16px;
  display: flex; flex-direction: column; gap: 6px; background: #ffffff; border: 1px solid #e2e8f0;
  border-radius: 18px; box-shadow: 0 20px 40px #18181b18;
  @media(min-width: 769px) { display: none; }
`;

const MobileLink = styled.a`
  padding: 12px 16px; border-radius: 10px; color: #475569; font-weight: 600;
  &[aria-current="location"] { background: #f1f5f9; color: #2563eb; }
`;

const sections = [["hero", "홈"], ["projects", "프로젝트"], ["about", "소개"], ["skills", "기술"], ["contact", "연락"]];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);
  const menuButton = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 10);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, window.scrollY / height) : 0);
      const current = sections.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 130);
      setActive(current.at(-1)?.[0] || "hero");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event) => { if (!nav.current?.contains(event.target)) setOpen(false); };
    const resize = () => { if (window.innerWidth > 768) setOpen(false); };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  const navigate = (id) => {
    setOpen(false);
    document.getElementById(id)?.focus({ preventScroll: true });
  };

  return (
    <Nav ref={nav} $scrolled={scrolled || open} aria-label="주요 메뉴">
      <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: "3%", height: 2, width: "94%", background: "#2563eb", transform: `scaleX(${progress})`, transformOrigin: "left" }} />
      <NavInner>
        <Logo href="#hero" onClick={() => navigate("hero")} aria-label="Suho 홈으로">Suho<span style={{ color: "#2563eb" }}>.</span></Logo>
        <NavMenu>
          {sections.map(([id, label]) => <NavLink key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => navigate(id)}>{label}</NavLink>)}
        </NavMenu>
        <MenuButton ref={menuButton} aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </MenuButton>
      </NavInner>
      {open && <MobileMenu id="mobile-menu">
        {sections.map(([id, label]) => <MobileLink key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => navigate(id)}>{label}</MobileLink>)}
      </MobileMenu>}
    </Nav>
  );
};

export default Header;
