import styled from "styled-components";
import { motion } from "framer-motion";

const Section = styled.section`
  background: #ffffff;
`;

const Inner = styled.div`
max-width: 1280px; margin: auto; padding: 100px 48px; display: grid; grid-template-columns: minmax(0, .85fr) minmax(0,1.3fr); gap: 80px; align-items: start; @media(max-width: 850px) { grid-template-columns: 1fr; gap: 32px; padding: 64px 24px; }
`;

const SectionLabel = styled.p`
  font-size: .72rem; font-weight: 700; letter-spacing: .16em; color: #2563eb; margin-bottom: 14px;
`;

const Heading = styled.h2`
font-size: clamp(2rem,3.5vw,3rem); line-height: 1.35; letter-spacing: -.05em; color: #18181b; word-break: keep-all;
`;

const Flex = styled.div`
display: flex; flex-direction: column;
`;

const Card = styled(motion.div)`
position: relative; padding: 32px 0 32px 56px; border-top: 1px solid #e5e7eb; &:last-child { border-bottom: 1px solid #e5e7eb; } &::before { content: attr(data-number); position: absolute; left: 0; top: 32px; color: #94a3b8; font-size: .8rem; font-weight: 600; }
`;

const Eyebrow = styled.span`
  display: inline-block; font-size: .7rem; color: #64748b; font-weight: 700; letter-spacing: .06em; margin-bottom: 12px;
`;

const Title = styled.h3`
font-size: 1.15rem; color: #18181b; line-height: 1.5; letter-spacing: -.03em; margin-bottom: 14px;
`;

const Summary = styled.p`
  font-size: 0.95rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.9rem;
  line-height: 1.6;
`;

const Description = styled.p`
  font-size: 0.875rem;
  line-height: 1.8;
  color: #6b7280;
  white-space: pre-line;
`;

const IntroRail = styled.div`position: sticky; top: 120px; @media(max-width: 850px) { position: static; }`;
const AboutSection = () => {
  const items = [
    {
      eyebrow: "기획 & 제작 효율",
      title: "상상을 빠르게 화면으로 구현하는 크리에이터",
      summary: "머릿속 아이디어를 최신 AI 툴로 신속하게 시각화합니다.",
      description:
        "Google Flow, Higgsfield 같은 생성형 AI 영상 툴을 조합해\n" +
        "기획 단계부터 제작까지의 시행착오를 줄입니다.\n" +
        "더 적은 시간으로 완성도 높은 스토리를 뽑아내는 것에 집중합니다."
    },
    {
      eyebrow: "연출 & 퀄리티",
      title: "디테일과 일관성을 놓치지 않는 연출력",
      summary: "장면이 바뀌어도 인물과 분위기가 깨지지 않게 잡습니다.",
      description:
        "AI 영상 특유의 '장면마다 튀는 현상'이나 캐릭터 붕괴를 막기 위해\n" +
        "프롬프트를 다각도로 테스트하고 시각적 연속성을 유지합니다.\n" +
        "시청자가 어색함 없이 스토리에 몰입하도록 만듭니다."
    },
    {
      eyebrow: "트렌드 & 감각",
      title: "트렌디한 시각 언어로 메시지를 전달하는 크리에이터",
      summary: "새로운 기술을 빠르게 흡수해 콘텐츠의 재미를 더합니다.",
      description:
        "매주 나오는 신규 AI 기능과 모션 기법을 직접 써보며\n" +
        "요즘 대중이 반응하는 영상 스타일을 계속 연구합니다.\n" +
        "기획 의도가 직관적으로 전달되는 영상 콘텐츠를 만듭니다."
    }
  ];

  return (
    <Section id="about" tabIndex={-1}>
      <Inner>
        <IntroRail><SectionLabel>02 / ABOUT</SectionLabel>
        <Heading>기술과 감각 사이,<br />저만의 방식으로 만듭니다.</Heading></IntroRail>

        <Flex>
          {items.map((item, idx) => (
            <Card
              key={idx}
              data-number={`0${idx + 1}`}
              whileHover={{ x: 4 }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Eyebrow>{item.eyebrow}</Eyebrow>
              <Title>{item.title}</Title>
              <Summary>{item.summary}</Summary>
              <Description>{item.description}</Description>
            </Card>
          ))}
        </Flex>
      </Inner>
    </Section>
  );
};

export default AboutSection;
