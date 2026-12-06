import styled from "styled-components";
import { motion } from "framer-motion";
import { Children, isValidElement, useState, useRef } from "react";
import { FaGithub, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

import {
  login, signup, mypage,
  area, subway, filter,
  category, comment, post,
  sealium_signup, dashboard,
  vc_issue, vc_list,
  newsive_intro,
  news,
  friend_add,
  friend_received,
  chat,
  media,
  travel_intro,
  service
} from "../../assets/gif";

import {
  nodeconnect, scoop, notionary_logo,
  Sealium_logo, NewSive_logo, daycanvas_logo
} from "../../assets/logo";

import myStoryVideo from "../../assets/my_story.mp4";
import watchAdviceVideo from "../../assets/watch_advice.mp4";
import footfallVideo from "../../assets/footfall.mp4";

/* ================= Slider ================= */

const SliderWrapper = styled.div`
position: relative; width: 100%; aspect-ratio: 16/10; overflow: hidden; border-radius: 8px; background: #f1f5f9;
`;

const Arrow = styled.button`
  position: absolute;
  top: 50%;
  ${({ $left }) => ($left ? "left: 0.5rem" : "right: 0.5rem")};
  transform: translateY(-50%);
  background: rgba(15,23,42,.85);
  border: 1px solid #64748b;
  color: white;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  &:hover { background: #a21caf; }
`;

const ModernSlider = ({ slides }) => {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);
  const move = (step) => setIndex((i) => (i + step + slides.length) % slides.length);
  const src = slides[index].image;
  const isVideo = src.endsWith(".mp4");
  return (
    <div role="region" aria-label="프로젝트 미리보기">
      <SliderWrapper
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (!isVideo && touchStart.current !== null) {
            const delta = touchStart.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 50) move(delta > 0 ? 1 : -1);
          }
          touchStart.current = null;
        }}
      >
        {isVideo ? <video key={src} src={src} controls playsInline preload="metadata" aria-label="프로젝트 영상" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          : <img key={src} src={src} loading="lazy" alt={`프로젝트 실행 화면 ${index + 1}`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />}
        {slides.length > 1 && <>
          <Arrow $left onClick={() => move(-1)} aria-label="이전 화면"><FaChevronLeft /></Arrow>
          <Arrow onClick={() => move(1)} aria-label="다음 화면"><FaChevronRight /></Arrow>
        </>}
      </SliderWrapper>
      {slides.length > 1 && <div style={{ display: "flex", justifyContent: "center", gap: 4, marginTop: 8 }}>
        {slides.map((_, i) => <button key={i} onClick={() => setIndex(i)} aria-label={`${i + 1}번 화면 보기`} aria-pressed={index === i} style={{ width: 44, height: 32, border: 0, borderRadius: 8, cursor: "pointer", color: index === i ? "white" : "#475569", background: index === i ? "#a21caf" : "#f1f5f9" }}>{i + 1}</button>)}
      </div>}
    </div>
  );
};

/* ================= Layout ================= */

const Section = styled.section`
  background: #ffffff;
`;

const Inner = styled.div`
max-width: 1280px; margin: auto; padding: 88px 48px 100px; @media(max-width: 700px) { padding: 64px 24px; }
`;

const SectionLabel = styled.p`
  font-size: .72rem; letter-spacing: .16em; font-weight: 700; color: #2563eb; margin-bottom: 14px;
`;

const Heading = styled.h2`
font-size: clamp(2rem,3.5vw,3rem); line-height: 1.3; letter-spacing: -.05em; color: #18181b; margin-bottom: 14px;
`;

const ProjectListLayout = styled.div`
display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 32px; align-items: start; @media(max-width: 800px) { grid-template-columns: 1fr; }
`;

const CardLayout = styled(motion.article)`
min-width: 0; padding: 0 0 24px; border: 1px solid #e5e7eb; border-radius: 14px; overflow: hidden; background: white; transition: box-shadow .25s; &:hover { box-shadow: 0 12px 32px #0f172a0a; } > div:not([role="region"]), > details { margin-left: 24px; margin-right: 24px; } > div[role="region"] { padding: 12px 12px 0; }
`;

const ProjectCard = ({ children }) => {
  const [left, right] = Children.toArray(children);
  const items = Children.toArray(left.props.children);
  const media = items.filter((item) => item.type === ModernSlider);
  const info = items.filter((item) => item.type === InfoCard);
  const text = items.filter((item) => item.type !== ModernSlider && item.type !== InfoCard);
  const title = items.find((item) => item.type === TitleWrapper);
  return <CardLayout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: .45 }}>
    {media.length ? media : <ProjectCover aria-hidden="true"><span>DESIGN & DEVELOPMENT</span><strong>{readText(title)}</strong><i>↗</i></ProjectCover>}
    <Left>{text}</Left>
    {info.length > 0 && <StackDetails><summary>사용 기술 보기 <span>＋</span></summary>{info}</StackDetails>}
    {right}
  </CardLayout>;
};

const ProjectCover = styled.div`
aspect-ratio: 16/10; padding: 32px; background: #f1f5f9; display: flex; flex-direction: column; justify-content: space-between; margin: 12px 12px 0 !important; border-radius: 8px; span { color: #64748b; font-size: .65rem; letter-spacing: .1em; } strong { color: #334155; font-size: 2rem; line-height: 1.2; letter-spacing: -.05em; } i { align-self: flex-end; font-size: 2rem; font-style: normal; }
`;
const StackDetails = styled.details`
  border-top: 1px solid #e2e8f0; margin: 18px 0 12px; padding-top: 14px;
  summary { cursor: pointer; font-size: .78rem; color: #64748b; list-style: none; display: flex; justify-content: space-between; }
  summary::-webkit-details-marker { display: none; }
  summary span { transition: transform .2s; }
  &[open] summary span { transform: rotate(45deg); }
`;


const Left = styled.div`
  display: flex; flex-direction: column; gap: 12px; margin-top: 22px;
`;

const RightLayout = styled.div`
  display: flex; flex-direction: column; gap: 14px;
`;

const ProjectNum = styled.span`
  font-size: .65rem; font-weight: 700; letter-spacing: .12em; color: #2563eb; text-transform: uppercase;
`;

const TitleWrapper = styled.div`
  display: flex;
  gap: 0.6rem;
  align-items: center;
`;

const ProjectLogo = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 8px;
`;

const Title = styled.h3`
  font-size: 1.5rem; font-weight: 750; letter-spacing: -.04em; color: #18181b; line-height: 1.3;
`;

const MetaInfo = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const MetaChip = styled.span`
  font-size: .68rem; padding: 3px 8px; background: #f1f5f9; border-radius: 5px; color: #64748b;
`;

const Description = styled.p`
  font-size: 0.9rem;
  line-height: 1.65;
  color: #475569;
`;

const InfoCard = styled.div`
  padding: 16px 0 0;
`;

const TechStack = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0;
  margin-top: 0.5rem;

  li {
    list-style: none;
    background: #f1f5f9;
    border-radius: 6px;
    padding: 0.25rem 0.65rem;
    font-size: 0.78rem;
    color: #475569;
    font-weight: 500;
  }
`;

const SummaryBox = styled.div`
  padding: 16px; border-left: 3px solid #2563eb; background: #ffffff; font-size: .85rem; color: #64748b; line-height: 1.8;
`;

const SectionTitle = styled.h4`
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #2563eb;
`;

const BulletList = styled.ul`
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  li {
    font-size: 0.875rem;
    line-height: 1.65;
    color: #475569;
  }
`;

const ProblemSolution = styled.div`
  font-size: 0.875rem;
  line-height: 1.7;
  color: #475569;

  strong { color: #1e293b; font-weight: 700; }
`;

const ButtonGroup = styled.div`
  display: flex; flex-wrap: wrap; gap: 8px; padding-top: 4px;
`;

const LinkButton = styled.a`
  min-width: 90px; flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 12px 10px; border: 1px solid #e2e8f0; border-radius: 10px; font-size: .8rem; font-weight: 650;
  color: #475569; background: #f8fafc; transition: background .2s, color .2s, transform .2s;
  &:hover { background: #a21caf; color: white; transform: translateY(-2px); }
`;

const StackTitle = styled.h4`
  font-size: 0.8rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.3rem;
`;

const PromptBox = styled.div`
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  overflow: hidden;
`;

const PromptTab = styled.div`
  display: flex;
  border-bottom: 1px solid #e5e5e5;
`;

const PromptTabItem = styled.button`
  border: 0;
  font-family: inherit;
  flex: 1;
  padding: 0.6rem 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ $active }) => ($active ? '#a21caf' : '#a1a1aa')};
  background: ${({ $active }) => ($active ? '#fff' : '#f7f7f7')};
  border-right: 1px solid #e5e5e5;
  cursor: pointer;
  transition: color 0.2s;

  &:last-child { border-right: none; }
  &:hover { color: #a21caf; }
`;

const PromptContent = styled.div`
  padding: 1.1rem 1.2rem;
  background: #fff;
`;

const PromptText = styled.p`
  font-size: 0.855rem;
  line-height: 1.75;
  color: #52525b;
  white-space: pre-line;
`;

const TabWrapper = styled.div`
display: flex; flex-wrap: wrap; gap: 8px; margin: 0;
`;

const TabButton = styled.button`
  padding: 10px 20px; border-radius: 10px; border: 1px solid ${({ $active }) => $active ? '#a21caf' : '#e2e8f0'};
  background: ${({ $active }) => $active ? '#a21caf' : 'transparent'}; color: ${({ $active }) => $active ? '#ffffff' : '#64748b'};
  font-size: .85rem; cursor: pointer; transition: background .2s, transform .2s;
  &:hover { transform: translateY(-2px); border-color: #a21caf; }
`;

const Detail = styled.details`
  border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background: #f8fafc;
  summary { cursor: pointer; color: #475569; font-weight: 650; font-size: .82rem; padding: 15px; }
  &[open] summary { border-bottom: 1px solid #e2e8f0; background: #f1f5f9; }
  > div { padding: 20px 16px; display: flex; flex-direction: column; gap: 16px; }
`;

const Right = ({ children }) => {
  const items = Children.toArray(children);
  const links = items.filter((child) => child.type === ButtonGroup);
  const content = items.filter((child) => child.type !== ButtonGroup);
  return <RightLayout>
    <Detail><summary>프로젝트 살펴보기 · 기능과 제작 과정</summary><div>{content}</div></Detail>
    {links}
  </RightLayout>;
};

const readText = (node) => Children.toArray(node).map((child) =>
  isValidElement(child) ? readText(child.props.children) : String(child)
).join(" ");

const ProjectList = ({ children, query, onReset }) => {
  const cards = Children.toArray(children).filter((child) => child.props.show && readText(child).toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <p role="status" style={{ color: "#64748b", fontSize: ".85rem", marginBottom: 24 }}>{cards.length}개의 프로젝트</p>
    {cards.length ? <ProjectListLayout>{cards}</ProjectListLayout> : <div style={{ textAlign: "center", padding: "4rem 1rem", background: "#f8fafc", borderRadius: 16 }}>
      <p>검색 결과가 없습니다. 다른 프로젝트명이나 기술로 검색해 주세요.</p>
      <TabButton onClick={onReset} style={{ marginTop: 20 }}>검색과 필터 초기화</TabButton>
    </div>}
  </>;
};

const SearchInput = styled.input`
width: 100%; max-width: 340px; padding: 12px 16px; border: 1px solid #e2e8f0; border-radius: 8px; font: inherit; font-size: .85rem; background: white; @media(max-width: 700px) { max-width: none; }
`;

const Toolbar = styled.div`display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 24px 0; margin: 24px 0; border-top: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb; @media(max-width: 700px) { flex-direction: column; align-items: stretch; }`;

const ProjectsSection = ({ projectFilter, setProjectFilter }) => {
  const [query, setQuery] = useState("");
  const [travelTab, setTravelTab] = useState("design");

  return (
    <Section id="projects" tabIndex={-1}>
      <Inner>
        <SectionLabel>01 / SELECTED WORK</SectionLabel>
        <Heading>프로젝트로 소개합니다.</Heading>
        <p style={{ color: "#64748b", fontSize: ".95rem" }}>웹 서비스부터 AI 영상까지. 관심 있는 작업을 골라 살펴보세요.</p>

        <Toolbar><TabWrapper>
          <TabButton aria-pressed={projectFilter === "all"} $active={projectFilter === "all"} onClick={() => setProjectFilter("all")}>전체보기</TabButton>
          <TabButton aria-pressed={projectFilter === "video"} $active={projectFilter === "video"} onClick={() => setProjectFilter("video")}>AI 영상 제작</TabButton>
          <TabButton aria-pressed={projectFilter === "web"} $active={projectFilter === "web"} onClick={() => setProjectFilter("web")}>웹 개발</TabButton>
        </TabWrapper>

        <SearchInput type="search" aria-label="프로젝트 검색" placeholder="프로젝트명, 기능, 기술로 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
        </Toolbar>
        <ProjectList query={query} onReset={() => { setQuery(""); setProjectFilter("all"); }}>

          {/* 01 - Watch Advertisement */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "video"}>
            <Left>
              <ProjectNum>01 — Watch Advertisement</ProjectNum>
              <TitleWrapper>
                <Title>시계 광고 영상</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2026.08.12</MetaChip>
                <MetaChip>광고 영상 제작</MetaChip>
                <MetaChip>1인 제작</MetaChip>
              </MetaInfo>
              <Description>
                AI 기술을 활용하여 제작한 고급 시계 광고 영상입니다.
              </Description>
              <ModernSlider slides={[
                { image: watchAdviceVideo },
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>Google Flow</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                고급스러움과 정교함을 시각적으로 연출하기 위해 AI 이미지/비디오 생성 툴을 연계하여 제작한 단편 광고 영상입니다.
              </SummaryBox>
              <SectionTitle>영상 주요 내용</SectionTitle>
              <BulletList>
                <li>시계의 세련된 디자인과 초침 움직임의 클로즈업 연출</li>
                <li>빛과 그림자의 대비를 통한 프리미엄 감성 극대화</li>
                <li>세련되고 묵직한 사운드 트랙과의 싱크로나이즈</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>영상 콘셉트 기획 및 스토리보드 작성</li>
                <li>AI 이미지 생성 및 비디오 변환 프롬프트 엔지니어링</li>
                <li>영상 편집, 사운드 디자인 및 후반 보정</li>
              </BulletList>
            </Right>
          </ProjectCard>

          {/* 02 - My Story */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "video"}>
            <Left>
              <ProjectNum>02 — My Story</ProjectNum>
              <TitleWrapper>
                <Title>My Story (나의 이야기)</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2026.08.09</MetaChip>
                <MetaChip>나의 이야기</MetaChip>
                <MetaChip>1인 제작</MetaChip>
              </MetaInfo>
              <Description>
                나의 이야기를 담은 영상입니다.
              </Description>
              <ModernSlider slides={[
                { image: myStoryVideo },
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>Google Flow</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                어제보다 오늘 더 발전하며, 변화하는 웹 개발 트렌드를 적극적으로 학습하고 적용하는 이수호의 이야기입니다.
              </SummaryBox>
              <SectionTitle>영상 주요 내용</SectionTitle>
              <BulletList>
                <li>개발을 시작하게 된 계기와 공부 과정</li>
                <li>프로젝트 수행을 통해 깨달은 협업과 문제 해결 능력</li>
                <li>AI 영상 제작 툴 활용</li>
                <li>어떤 개발자가 되고 싶은지에 대한 비전 제시</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>영상 기획 및 스크립트 작성</li>
                <li>영상 촬영, 편집 및 자막 제작</li>
              </BulletList>
            </Right>
          </ProjectCard>

          {/* 03 - Futsal Shoes Advertisement */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "video"}>
            <Left>
              <ProjectNum>03 — Futsal Shoes Advertisement</ProjectNum>
              <TitleWrapper>
                <Title>풋살화 광고 영상</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2026.08.21</MetaChip>
                <MetaChip>광고 영상 제작</MetaChip>
                <MetaChip>1인 제작</MetaChip>
              </MetaInfo>
              <Description>
                AI 기술을 활용하여 제작한 풋살화 광고 영상입니다.
              </Description>
              <ModernSlider slides={[
                { image: footfallVideo },
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>Newtake AI</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                역동적이고 역동적인 스포츠 브랜드 감성을 살리기 위해 AI 비디오 생성 프롬프트를 고도화하여 제작한 광고 영상입니다.
              </SummaryBox>
              <SectionTitle>영상 주요 내용</SectionTitle>
              <BulletList>
                <li>풋살화의 다이내믹한 움직임과 디테일한 재질감의 클로즈업 연출</li>
                <li>스피디한 카메라 무빙과 교차 편집을 통해 스포츠 감성 극대화</li>
                <li>비트감 있고 강렬한 사운드 디자인과의 완벽한 싱크로율</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>영상 기획, 연출 및 스토리보드 작성</li>
                <li>AI 프롬프트 엔지니어링을 통한 이미지 생성 및 비디오 업스케일링</li>
                <li>영상 편집, 사운드 디자인 및 오디오 믹싱</li>
              </BulletList>
            </Right>
          </ProjectCard>


          {/* Suho Coffee Automation Platform */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>10 — AI Automation Platform</ProjectNum>
              <TitleWrapper>
                <Title>Suho Coffee · 수호카페 자동화</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2026.11.01 배포</MetaChip>
                <MetaChip>개발 완료</MetaChip>
                <MetaChip>웹 프로젝트</MetaChip>
                <MetaChip>AI 업무 자동화</MetaChip>
                <MetaChip>RAG</MetaChip>
              </MetaInfo>
              <Description>
                문서 관리, AI 상담, 워크플로우 실행을 하나의 웹 환경으로 통합한
                사내 업무 자동화 플랫폼
              </Description>
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>React</li>
                  <li>JavaScript</li>
                  <li>Styled-Components</li>
                  <li>TanStack React Query</li>
                  <li>Zustand</li>
                  <li>Node.js</li>
                  <li>Express</li>
                  <li>Supabase</li>
                  <li>PostgreSQL / pgvector</li>
                  <li>Gemini AI</li>
                  <li>Vercel</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                다양한 문서의 텍스트 추출부터 임베딩, 벡터 검색, AI 답변 생성까지
                연결하고, 역할별 권한과 자동화 실행 이력을 관리하는 프로젝트입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>PDF·Word·PPT·Excel 파일 업로드 및 내용 자동 요약</li>
                <li>문서 조회·수정·삭제·다운로드와 처리 실패 시 재시도</li>
                <li>사내 문서를 참고하는 AI 상담, 대화 내역 확인 및 상담 내용 요약</li>
                <li>관리자의 회원 가입 승인·반려 및 구성원 권한 관리</li>
                <li>자동화 작업 등록·실행·일시정지 및 노션 페이지 생성·동기화</li>
                <li>자동화 작업의 성공·실패 여부, 소요 시간 및 오류 내용 확인</li>
              </BulletList>
              <SectionTitle>담당 기능</SectionTitle>
              <BulletList>
                <li>인증·권한 관리와 Supabase 기반 비동기 문서 처리 구성</li>
                <li>문서 청크 분리·임베딩·유사도 검색 기반 AI 상담 구현</li>
                <li>워크플로우 데이터 구조 및 실행 결과 기록 구현</li>
              </BulletList>
              <SectionTitle>이슈 및 해결 접근</SectionTitle>
              <ProblemSolution>
                <strong>문서 형식마다 다른 데이터 추출 방식</strong><br />
                PDF·Word·PPT·Excel에 파일별 파서를 적용해 텍스트와 시트 데이터를
                추출하고, AI 요약과 문서 검색으로 연결했습니다.<br /><br />
                <strong>사내 문서에 없는 AI 답변 생성 가능성</strong><br />
                문서를 청크로 분리하고 Gemini Embedding과 pgvector 유사도 검색을
                적용해, 관련 문서를 근거로 응답하고 참고 문서를 함께 제공합니다.<br /><br />
                <strong>자동화 실패 원인과 실행 이력 추적</strong><br />
                실행 성공·실패 상태, 소요 시간, 에러 메시지와 작업 결과를 기록하여
                실행 로그 화면에서 확인할 수 있도록 구성했습니다.
              </ProblemSolution>
              <SectionTitle>개선 과제 및 해결 방안</SectionTitle>
              <BulletList>
                <li>서버리스의 장시간 작업 제약: DB 작업 상태 관리와 별도 작업 큐·워커 도입</li>
                <li>비정형 엑셀의 컬럼·타입 불일치: 시트·셀 분석을 바탕으로 AI 매핑과 데이터 검증 고도화</li>
                <li>외부 웹훅 중복·실패 가능성: 연동 확장 시 이벤트 ID 기반 중복 방지와 재시도 정책 도입</li>
                <li>서버 측 권한 검증 강화: 관리자 권한 부여 제한, API별 RBAC 검증과 JWT 환경 변수 관리</li>
              </BulletList>
              <ProblemSolution>
                README에 정리된 기술적 과제와 개선 방향을 바탕으로 작성했으며,
                실제 장애 발생 이력을 의미하지 않습니다.
              </ProblemSolution>
              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/Suho_Coffee" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
                <LinkButton href="https://github.com/susuholee/Suho_Coffee/blob/main/README.md" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> 기술 문서
                </LinkButton>
                <LinkButton href="https://suho-coffee.vercel.app/" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> 배포
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>

          {/* 05 - DayCanvas */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>05 — Personal Project</ProjectNum>
              <TitleWrapper>
                <ProjectLogo src={daycanvas_logo} />
                <Title>DayCanvas</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2026.04.12 ~ 2026.04.14</MetaChip>
                <MetaChip>개인 프로젝트</MetaChip>
                <MetaChip>1인 개발</MetaChip>
              </MetaInfo>
              <Description>
                구글 캘린더 연동과 포스트잇 메모를 결합한 개인 맞춤형 일정 & 메모 캔버스 플랫폼
              </Description>
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>React (Vite)</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>React Query</li>
                  <li>Supabase</li>
                  <li>date-fns</li>
                  <li>Framer Motion</li>
                  <li>Axios</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                구글 캘린더 API 실시간 연동 및 Supabase 기반의 실시간 데이터 동기화를 통해 복잡한 설정 없이 일상 일정과 메모를 하나의 캔버스 위에 통합적으로 관리하는 웹 플랫폼입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>Google OAuth 및 Calendar API 연동을 통한 실시간 월별 일정 동기화</li>
                <li>포스트잇 스타일의 카드 UI를 활용한 메모 및 할 일(Todo) 관리</li>
                <li>월별 총급여 입력 시 4대 보험 및 세금 공제 내역 자동 산출 (SalaryView)</li>
                <li>Supabase Realtime 기반의 1:1 관리자 문의 게시판 (InquiryBoard)</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>프론트엔드 UI/UX 설계 및 전체 컴포넌트 개발</li>
                <li>Google OAuth 2.0 및 Google Calendar API 연동 구현</li>
                <li>Supabase Auth 기반 사용자 회원가입/로그인 및 세션 관리</li>
                <li>급여 및 공제 세부 금액을 시각화하는 데이터 차트 및 테이블 설계</li>
                <li>Vercel을 활용한 서비스 배포 및 지속적 통합(CI/CD)</li>
              </BulletList>
              <SectionTitle>이슈 및 해결</SectionTitle>
              <ProblemSolution>
                <strong>이슈</strong><br />
                구글 캘린더 실시간 연동 시 데이터 갱신 지연으로 캘린더 뷰와 메모 간의 동기화 불일치 현상 발생<br /><br />
                <strong>해결</strong><br />
                TanStack React Query의 캐싱 메커니즘과 Stale-While-Revalidate 전략을 활용하고, API 응답 데이터를 가공하는 로직을 커스텀 훅으로 모듈화하여 실시간 정합성 유지
              </ProblemSolution>
              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/DayCanvas" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
                <LinkButton href="https://day-canvas.vercel.app" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> 배포
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>




          {/* 04 - 여행성향연구소 */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>04 — Personal Project</ProjectNum>
              <TitleWrapper>
                <Title>여행성향연구소</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2026.02.16 ~ 2026.02.20</MetaChip>
                <MetaChip>개인 프로젝트</MetaChip>
                <MetaChip>1인 개발</MetaChip>
              </MetaInfo>
              <Description>
                AI 기반 여행 성향 분석 및 맞춤 여행지 추천 서비스
              </Description>
              <ModernSlider slides={[
                { image: travel_intro },
                { image: service },
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>Next.js</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Supabase</li>
                  <li>OpenAI API</li>
                  <li>Vercel</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                노 코드 기반으로 AI 추천 흐름 전반을 설계하며
                서버리스 아키텍처를 단독으로 구현한 프로젝트입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>여행 목적·동행·예산·분위기 입력 기반 AI 성향 분석</li>
                <li>2단계 AI 추천 시스템으로 맞춤 여행지 3곳 제시</li>
                <li>이메일 / 카카오 소셜 로그인 및 마이페이지</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>프론트엔드 및 서버리스 API 전체 개발</li>
                <li>AI 추천 흐름 및 인증 구조 설계</li>
              </BulletList>
              <PromptBox>
                <PromptTab>
                  <PromptTabItem aria-pressed={travelTab === "design"} $active={travelTab === "design"} onClick={() => setTravelTab("design")}>프롬프트 설계</PromptTabItem>
                  <PromptTabItem aria-pressed={travelTab === "result"} $active={travelTab === "result"} onClick={() => setTravelTab("result")}>검토 & 개선</PromptTabItem>
                </PromptTab>
                <PromptContent>
                  {travelTab === "design" ? (
                    <PromptText>{`먼저 일반 계정과 카카오 계정 로그인으로 로그인 방식으로 설계한다.

1. 일반 계정은 이메일, 비밀번호, 닉네임 총 3개의 데이터 정보를 받는다.
2. 카카오 계정은 카카오 OAuth2.0 인증 기반을 통해 데이터 정보를 받는다.
3. 쿠키 기반을 통해 세션을 유지하도록 한다.

Next.JS로 App Router 구조로 설계하고

제약조건은 아래와 같은 구조로 나뉜다.

Supabase Auth 기반을 따른다
- Supabase 기본 인증 체계를 따름
- JWT를 직접 생성하거나 저장하지 않음
- 쿠키 기반 세션 유지 구조로 설계`}</PromptText>
                  ) : (
                    <PromptText>{`AI가 생성한 초기 코드에서 발견한 문제와 개선 내용

이메일 인증 처리 로직 보완
- 초기 AI 설계에서는 이메일 인증 이후 유저가 생성되는 구조로 제안되었으나,
실제 동작 검증 과정에서 인증 여부와 관계없이 계정이 생성될 가능성을 확인하였다.
이를 개선하기 위해 이메일 인증 완료 이후에만 정상 로그인이 가능하도록
인증 상태 기반 분기 로직을 추가하였다.

중복 이메일 가입 방지 로직 추가
- 초기 구조에서는 동일 이메일로 중복 가입이 가능하였다.
users 테이블에서 기존 이메일 존재 여부를 사전 검증하도록 수정하고,
이미 가입된 이메일일 경우 오류 메시지를 반환하도록 처리하였다.

보안성 개선 -> 유효성 검증 강화
- 닉네임 및 이메일 입력값의 앞뒤 공백이 제거되지 않는 문제를 발견하였다.
trim() 처리를 추가하고, 이메일 형식 및 닉네임 유효성 검증 로직을 보완하여
데이터 정합성과 보안성을 강화하였다.`}</PromptText>
                  )}
                </PromptContent>
              </PromptBox>

              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/AI_Travel_Project" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
                <LinkButton href="https://travel-lab.vercel.app" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> 배포
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>

          {/* 05 - NewSive */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>05 — Personal Project</ProjectNum>
              <TitleWrapper>
                <ProjectLogo src={NewSive_logo} />
                <Title>NewSive</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2025.12.02 ~ 2026.02.01</MetaChip>
                <MetaChip>개인 프로젝트</MetaChip>
                <MetaChip>1인 개발</MetaChip>
              </MetaInfo>
              <Description>
                최신 뉴스 기반 정보 공유와 사용자 소통을 중심으로 한 웹 플랫폼
              </Description>
              <ModernSlider slides={[
                { image: newsive_intro },
                { image: news },
                { image: friend_add },
                { image: friend_received },
                { image: chat },
                { image: media },
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>Next.js</li>
                  <li>TypeScript</li>
                  <li>Zustand</li>
                  <li>React Query</li>
                  <li>NestJS</li>
                  <li>Socket.IO</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                Socket 기반 채팅 기능과 인증 기능을 구현하며
                서비스 전반을 단독으로 개발한 프로젝트입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>최신 뉴스 API 기반 피드 및 상세 페이지</li>
                <li>Socket 기반 친구 1:1 채팅 및 알림</li>
                <li>JWT 인증과 보호 라우팅 설계</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>프론트엔드 및 백엔드 전체 개발</li>
                <li>인증 및 실시간 통신 구조 설계</li>
              </BulletList>
              <SectionTitle>이슈 및 해결</SectionTitle>
              <ProblemSolution>
                <strong>이슈</strong><br />
                친구 추가 시 데이터 불일치 발생<br /><br />
                <strong>해결</strong><br />
                양방향 관계와 알림 생성 로직을 하나의 트랜잭션으로 처리
              </ProblemSolution>
              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/NewSive_Project" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
                <LinkButton href="https://www.newsive.store" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> 배포
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>

          {/* 06 - Sealium */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>06 — Team Project</ProjectNum>
              <TitleWrapper>
                <ProjectLogo src={Sealium_logo} />
                <Title>Sealium</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2025.08.04 ~ 2025.09.17</MetaChip>
                <MetaChip>팀 프로젝트</MetaChip>
                <MetaChip>3인 팀</MetaChip>
              </MetaInfo>
              <Description>
                DID 기반 VC 발급 및 검증을 지원하는 보안 중심 웹 플랫폼
              </Description>
              <ModernSlider slides={[
                { image: sealium_signup },
                { image: dashboard },
                { image: vc_issue },
                { image: vc_list }
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>Next.js</li>
                  <li>React Query</li>
                  <li>Zustand</li>
                  <li>Tailwind CSS</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                복잡한 VC 흐름을 UI로 정리하고
                상태 관리 구조를 설계한 프론트엔드 프로젝트입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>DID 기반 VC 발급, 조회, 상태 관리 UI</li>
                <li>서버 상태와 전역 상태 분리</li>
                <li>반응형 인증, 대시보드 화면</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>프론트엔드 핵심 UI 구현</li>
                <li>상태 관리 구조 설계</li>
              </BulletList>
              <SectionTitle>이슈 및 해결</SectionTitle>
              <ProblemSolution>
                <strong>이슈</strong><br />
                로그인 리다이렉트 무한 렌더링<br /><br />
                <strong>해결</strong><br />
                전역 레이아웃으로 로직 이동 및 조건 분기 처리
              </ProblemSolution>
              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/DID_project_Client" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>

          {/* 07 - Notionary */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>07 — Team Project</ProjectNum>
              <TitleWrapper>
                <ProjectLogo src={notionary_logo} />
                <Title>Notionary</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2025.05.16 ~ 2025.06.01</MetaChip>
                <MetaChip>팀 프로젝트</MetaChip>
                <MetaChip>3인 팀</MetaChip>
              </MetaInfo>
              <Description>
                노션 워크스페이스 공유 기반 커뮤니티 플랫폼
              </Description>
              <ModernSlider slides={[
                { image: category },
                { image: post },
                { image: comment }
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>React</li>
                  <li>Redux</li>
                  <li>Node.js</li>
                  <li>MySQL</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                커뮤니티 서비스의 기본 구조와
                상태 관리 개념을 학습한 프로젝트입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>게시글, 댓글, 좋아요 커뮤니티 기능</li>
                <li>워크스페이스 첨부 구조</li>
                <li>카테고리 기반 게시글 필터링</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>게시글 CRUD 및 댓글 기능 구현</li>
                <li>인증 구조 개선 설계 경험</li>
              </BulletList>
              <SectionTitle>이슈 및 해결</SectionTitle>
              <ProblemSolution>
                <strong>이슈</strong><br />
                복합 콘텐츠로 인한 화면 가독성 저하<br /><br />
                <strong>해결</strong><br />
                워크스페이스를 모달 및 탭 구조로 분리
              </ProblemSolution>
              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/Notionary_Project" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>

          {/* 08 - Scoop */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>08 — Team Project</ProjectNum>
              <TitleWrapper>
                <ProjectLogo src={scoop} />
                <Title>Scoop</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2025.04.02 ~ 2025.04.18</MetaChip>
                <MetaChip>팀 프로젝트</MetaChip>
                <MetaChip>3인 팀</MetaChip>
              </MetaInfo>
              <Description>
                위치 기반 동호회 탐색 웹 서비스
              </Description>
              <ModernSlider slides={[
                { image: area },
                { image: subway },
                { image: filter }
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>Node.js</li>
                  <li>Express</li>
                  <li>EJS</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                지도 기반 탐색 흐름을 개선하며
                위치 기반 UX를 설계한 프로젝트입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>Kakao Map API 기반 위치 마커 시각화</li>
                <li>지역, 광역 단위 필터링 로직</li>
                <li>지도와 리스트 상태 동기화</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>지도 API 연동</li>
                <li>탐색 및 필터링 로직 설계</li>
              </BulletList>
              <SectionTitle>이슈 및 해결</SectionTitle>
              <ProblemSolution>
                <strong>이슈</strong><br />
                동일 위치 마커 겹침 문제<br /><br />
                <strong>해결</strong><br />
                회원 수 기준 마커 크기 차등 적용
              </ProblemSolution>
              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/scoop_project/tree/susu" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
                <LinkButton href="https://joinscoop.store" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> 배포
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>

          {/* 09 - Node_Connect */}
          <ProjectCard show={projectFilter === "all" || projectFilter === "web"}>
            <Left>
              <ProjectNum>09 — Team Project</ProjectNum>
              <TitleWrapper>
                <ProjectLogo src={nodeconnect} />
                <Title>Node_Connect</Title>
              </TitleWrapper>
              <MetaInfo>
                <MetaChip>2025.02.14 ~ 2025.02.21</MetaChip>
                <MetaChip>팀 프로젝트</MetaChip>
                <MetaChip>5인 팀</MetaChip>
              </MetaInfo>
              <Description>
                서버 없이 구현한 영화 추천 웹 플랫폼
              </Description>
              <ModernSlider slides={[
                { image: login },
                { image: signup },
                { image: mypage }
              ]} />
              <InfoCard>
                <StackTitle>기술 스택</StackTitle>
                <TechStack>
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                </TechStack>
              </InfoCard>
            </Left>
            <Right>
              <SummaryBox>
                인증 구조의 한계를 직접 경험하며
                웹 서비스 기본 구조를 학습한 프로젝트입니다.
              </SummaryBox>
              <SectionTitle>주요 기능</SectionTitle>
              <BulletList>
                <li>LocalStorage·Cookie 기반 로그인</li>
                <li>마이페이지 사용자 정보 관리</li>
                <li>서버 없는 인증 구조 경험</li>
              </BulletList>
              <SectionTitle>담당 역할</SectionTitle>
              <BulletList>
                <li>로그인, 회원가입 구현</li>
                <li>마이페이지 조회, 수정</li>
              </BulletList>
              <SectionTitle>이슈 및 해결</SectionTitle>
              <ProblemSolution>
                <strong>이슈</strong><br />
                인증 보안 구조의 한계<br /><br />
                <strong>해결</strong><br />
                JWT 기반 인증 필요성 인지 및 이후 프로젝트에 반영
              </ProblemSolution>
              <ButtonGroup>
                <LinkButton href="https://github.com/susuholee/NodeConnect_project" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> GitHub
                </LinkButton>
                <LinkButton href="https://nodeconnectproject.vercel.app/" target="_blank" rel="noopener noreferrer">
                  <FiExternalLink /> 배포
                </LinkButton>
              </ButtonGroup>
            </Right>
          </ProjectCard>

        </ProjectList>
      </Inner>
    </Section>
  );
};

export default ProjectsSection;
