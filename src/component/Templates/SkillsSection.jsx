import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { SiOpenai } from "react-icons/si";
import {
  javascript,
  typescript,
  react,
  next,
  tailwind,
  styledcomponent,
  react_query,
  zustand,
  nest,
  Postgresql,
  Prisma,
  cursorAi,
  windsurf,
  claudeCode,
  supabase,
  antigravity,
  flow
} from "../../assets/icons";

const Section = styled.section`
background: #f8fafc; border-top: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb;
`;

const Inner = styled.div`
max-width: 1280px; margin: auto; padding: 100px 48px; display: grid; grid-template-columns: minmax(0,.85fr) minmax(0,1.3fr); gap: 80px; align-items: start; @media(max-width: 850px) { padding: 64px 24px; grid-template-columns: 1fr; gap: 32px; }
`;

const SectionLabel = styled.p`
  font-size: .72rem; font-weight: 700; letter-spacing: .16em; color: #2563eb; margin-bottom: 14px;
`;

const Title = styled.h2`
font-size: clamp(2rem,3.5vw,3rem); line-height: 1.3; letter-spacing: -.05em; color: #18181b; margin-bottom: 20px;
`;

const Description = styled.p`
  color: #64748b; font-size: .95rem; margin-bottom: 32px;
`;

const CategoryRow = styled(motion.div)`
padding: 24px 0; border-top: 1px solid #e2e8f0; &:last-child { border-bottom: 1px solid #e2e8f0; }
`;

const CategoryLabel = styled.h3`
  font-size: .75rem; color: #64748b; letter-spacing: .06em; margin-bottom: 20px;
`;

const CardGrid = styled.div`
display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; @media(max-width: 520px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
display: flex; gap: 12px; padding: 16px; background: white; border: 1px solid #e5e7eb; border-radius: 10px; transition: border-color .2s, transform .2s; &:hover { border-color: #93c5fd; transform: translateY(-3px); }
`;

const Icon = styled.img`
  width: 30px;
  height: 30px;
  object-fit: contain;
  margin-top: 2px;
  flex-shrink: 0;
`;

const ToolIcon = styled.div`
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
  flex-shrink: 0;
  color: #111827;
  font-size: 28px;
`;

const CardText = styled.div`
  flex: 1;
  min-width: 0;
`;

const Name = styled.p`
  font-size: 0.9rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.25rem;
`;

const Used = styled.p`
  font-size: .8rem; color: #64748b; line-height: 1.6;
`;

const SKILLS = [
  {
    title: "프로그래밍 언어",
    items: [
      { name: "JavaScript", img: javascript, used: "비동기 처리 및 인터랙션 로직 구현" },
      { name: "TypeScript", img: typescript, used: "타입 기반 데이터 구조 설계 및 안정적인 코드 작성" },
    ],
  },
  {
    title: "프레임워크",
    items: [
      { name: "Next.js", img: next, used: "서버 사이드 렌더링을 기반으로 초기 데이터 처리 및 컴포넌트 구조 설계" },
      { name: "NestJS", img: nest, used: "모듈 기반 아키텍처 설계 및 Controller/Service 계층 구조 설계" },
    ],
  },
  {
    title: "라이브러리",
    items: [
      { name: "React", img: react, used: "함수형 컴포넌트 기반 UI 설계 및 재사용 가능한 구조 설계" },
    ],
  },
  {
    title: "상태 관리",
    items: [
      { name: "React Query", img: react_query, used: "서버 상태 관리 및 API 캐싱 전략 적용" },
      { name: "Zustand", img: zustand, used: "전역 UI 상태 및 사용자 인터랙션 상태 관리" },
    ],
  },
  {
    title: "스타일링",
    items: [
      { name: "Tailwind CSS", img: tailwind, used: "유틸리티 클래스를 활용해 빠른 UI 구성 및 반응형 레이아웃 구현" },
      { name: "Styled-Components", img: styledcomponent, used: "컴포넌트 단위로 스타일을 분리하고 props 기반으로 동적인 스타일을 제어하기 위해 사용" },
    ],
  },
  {
    title: "데이터베이스",
    items: [
      { name: "PostgreSQL", img: Postgresql, used: "관계형 데이터 구조 설계 및 정규화 기반 모델링" },
      { name: "Prisma", img: Prisma, used: "타입 기반 ORM을 활용한 데이터 접근 로직 구현" },
    ],
  },
  {
    title: "백엔드 서비스",
    items: [
      { name: "Supabase", img: supabase, used: "PostgreSQL 기반 DB, Auth, Storage를 통합 제공하는 BaaS 플랫폼 활용" },
    ],
  },
  {
    title: "AI 개발 도구",
    items: [
      { name: "Cursor AI", img: cursorAi, used: "기능 구현 가속 및 반복 작업 자동화" },
      { name: "Windsurf", img: windsurf, used: "프로젝트 코드 분석 및 자동 코드 생성 경험" },
      { name: "Claude Code", img: claudeCode, used: "AI 기반 코드 설계 및 프롬프트 엔지니어링 활용" },
      { name: "Codex", icon: SiOpenai, used: "AI 기반 코드 작성, 리팩터링 및 개발 작업 자동화" },
      { name: "Antigravity", img: antigravity, used: "AI 에이전트 기반 코드 생성 및 개발 작업 자동화" },
    ],
  },
  {
    title: "AI 영상 도구",
    items: [
      { name: "Google FLOW", img: flow, used: "AI 기반 영상 제작 도구로 포트폴리오 영상 및 소개 영상 제작" },
    ],
  },
];

const FilterRow = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px;
  button { padding: 10px 20px; border: 1px solid #e2e8f0; border-radius: 10px; color: #475569; background: transparent; cursor: pointer; transition: background .2s; }
  button[aria-pressed="true"] { background: #a21caf; color: #fff; border-color: #a21caf; }
  button:hover { border-color: #a21caf; }
`;
const GroupGrid = styled.div`
display: flex; flex-direction: column; gap: 0;
`;

const SkillsIntro = styled.div`position: sticky; top: 120px; @media(max-width: 850px) { position: static; }`;
const SkillsSection = () => {
  const [category, setCategory] = useState("전체");
  return (
    <Section id="skills" tabIndex={-1}>
      <Inner>
        <SkillsIntro><SectionLabel>03 / TOOLKIT</SectionLabel>
        <Title>아이디어에 맞는 도구들.</Title>
        <Description>
          실제 프로젝트에서 문제를 해결하며 활용한 기술과 개발 도구입니다.
        </Description>

        <FilterRow aria-label="기술 분야 선택">
          {["전체", "웹 개발", "AI 도구"].map((label) => <button key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>)}
        </FilterRow></SkillsIntro>
        <GroupGrid>
        {SKILLS.filter((group) => category === "전체" || (category === "AI 도구" ? group.title.startsWith("AI") : !group.title.startsWith("AI"))).map((group) => (
          <CategoryRow key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .4 }}>
            <CategoryLabel>{group.title}</CategoryLabel>
            <CardGrid>
              {group.items.map((skill) => (
                <Card key={skill.name}>
                  {skill.img && <Icon loading="lazy" src={skill.img} alt={skill.name} />}
                  {skill.icon && (
                    <ToolIcon aria-hidden="true">
                      <skill.icon />
                    </ToolIcon>
                  )}
                  <CardText>
                    <Name>{skill.name}</Name>
                    {skill.used && <Used>{skill.used}</Used>}
                  </CardText>
                </Card>
              ))}
            </CardGrid>
          </CategoryRow>
        ))}
        </GroupGrid>
      </Inner>
    </Section>
  );
};

export default SkillsSection;
