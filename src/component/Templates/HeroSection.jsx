import styled from "styled-components";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiArrowDown, FiCode, FiPlay } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import profileImg from "../../assets/myprofile.jpg";

const Section = styled.section`
background: #fff; position: relative; border-bottom: 1px solid #e5e7eb;
`;
const Container = styled.div`
max-width: 1200px; margin: auto; padding: 150px 40px 80px;
display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, .85fr); gap: 72px; align-items: center;
@media(max-width: 850px) { padding: 120px 24px 56px; gap: 36px; grid-template-columns: 1fr; }
`;
const Intro = styled(motion.div)`
min-width: 0; text-align: left;
`;
const Eyebrow = styled.p`
font-size: .7rem; letter-spacing: .18em; color: #64748b; margin-bottom: 28px; text-transform: uppercase;
`;
const Heading = styled.h1`
font-size: clamp(2.4rem,4.5vw,4rem); letter-spacing: -.055em; font-weight: 750; line-height: 1.3; color: #18181b; margin-bottom: 24px; word-break: keep-all;
span { display: block; }
em { color: #2563eb; font-style: normal; }
`;
const Name = styled.p`
font-size: .8rem; color: #64748b; font-weight: 500; letter-spacing: .08em; margin-bottom: 24px;
`;
const SubText = styled.p`
max-width: 500px; font-size: .95rem; color: #64748b; line-height: 1.9; word-break: keep-all;
`;
const Actions = styled.div`
display: flex; gap: 12px; flex-wrap: wrap; margin-top: 30px;
`;
const Action = styled(motion.a)`
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 15px 20px;
  border-radius: 12px; font-size: .85rem; font-weight: 650; color: ${({ $primary }) => $primary ? '#fff' : '#18181b'};
  background: ${({ $primary }) => $primary ? '#a21caf' : '#fff9'}; border: 1px solid #18181b20;
  transition: background .2s, color .2s;
  &:hover { background: #a21caf; border-color: #a21caf; color: white; }
`;
const Visual = styled(motion.div)`
width: 100%; max-width: 380px; justify-self: end; perspective: 1000px;
@media(max-width: 850px) { grid-row: 1; justify-self: start; max-width: 280px; }
`;
const Portrait = styled(motion.div)`
width: 100%; aspect-ratio: 800 / 1029; border-radius: 18px; overflow: hidden;
background: #f8fafc; border: 1px solid #e5e7eb; box-shadow: 0 16px 48px #0f172a0a;
img { display: block; width: 100%; height: 100%; object-fit: contain; }
`;
const Badge = styled.div`
display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 18px 2px 0;
small { font-size: .65rem; letter-spacing: .1em; color: #64748b; }
strong { font-size: .85rem; font-weight: 600; color: #334155; }
`;
const Bottom = styled.div`
max-width: 1200px; margin: auto; padding: 24px 32px; border-top: 1px solid #e5e7eb; display: flex; justify-content: space-between; gap: 20px; flex-wrap: wrap; color: #64748b; font-size: .65rem; letter-spacing: .08em; a { display: flex; align-items: center; gap: 8px; } a:hover { color: #2563eb; }
`;
const HeroSection = ({ setProjectFilter }) => {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(x, { stiffness: 120, damping: 20 });
  const reset = () => { x.set(0); y.set(0); };
  return <Section id="hero" tabIndex={-1}>
    <Container>
      <Intro initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <Eyebrow>LEE SUHO — PORTFOLIO</Eyebrow>
        <Heading>AI로 만들고,<span>코드로 연결하는</span><span>크리에이터 <em>이수호</em>입니다.</span></Heading>
        <Name>WEB DEVELOPMENT / AI VIDEO CREATION</Name>
        <SubText>AI 기술로 개발부터 영상까지. 생성형 AI와 최신 기술 스택을 활용해 아이디어를 빠르게 구현하고, 감각적인 스토리와 실용적인 코드로 완성합니다.</SubText>
        <Actions>
          <Action $primary href="#projects" whileHover={{ y: -4 }} whileTap={{ scale: .97 }} onClick={() => setProjectFilter("web")}><FiCode /> 개발 프로젝트 <FiArrowUpRight /></Action>
          <Action href="#projects" whileHover={{ y: -4 }} whileTap={{ scale: .97 }} onClick={() => setProjectFilter("video")}><FiPlay /> 영상 프로젝트 <FiArrowUpRight /></Action>
        </Actions>
      </Intro>
      <Visual initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .15 }}
        onPointerMove={(event) => {
          if (reduced || event.pointerType !== "mouse") return;
          const rect = event.currentTarget.getBoundingClientRect();
          x.set(((event.clientX - rect.left) / rect.width - .5) * 10);
          y.set(-((event.clientY - rect.top) / rect.height - .5) * 10);
        }} onPointerLeave={reset}>
        <Portrait style={{ rotateX, rotateY }}><img src={profileImg} alt="이수호 프로필 사진" width="800" height="1029" fetchPriority="high" /></Portrait>
        
        <Badge><strong>이수호 · LEE SUHO</strong><small>DEVELOPER & CREATOR</small></Badge>
      </Visual>
    </Container>
    <Bottom><span>CREATIVE THINKING. PRACTICAL MAKING.</span><a href="https://github.com/susuholee" target="_blank" rel="noopener noreferrer"><FaGithub /> GITHUB <FiArrowUpRight /></a><a href="#projects">EXPLORE MY WORK <FiArrowDown /></a></Bottom>
  </Section>;
};
export default HeroSection;
