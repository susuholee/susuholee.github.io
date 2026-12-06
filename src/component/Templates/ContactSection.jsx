import { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiMail, FiExternalLink } from "react-icons/fi";

const Section = styled.section`
background: #fff;
`;

const Inner = styled.div`
max-width: 1280px; margin: auto; padding: 100px 48px 72px; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 24px 80px; align-items: start; @media(max-width: 850px) { grid-template-columns: 1fr; padding: 64px 24px; gap: 24px; }
`;

const SectionLabel = styled.p`
  font-size: .72rem; letter-spacing: .16em; color: #2563eb; margin-bottom: 28px;
`;

const Heading = styled.h2`
font-size: clamp(2.5rem,4vw,4rem); line-height: 1.25; font-weight: 700; letter-spacing: -.06em; color: #18181b; margin-bottom: 24px;
`;

const SubText = styled.p`
  color: #64748b; line-height: 1.8; margin-bottom: 48px;
`;

const CardRow = styled.div`
display: flex; flex-direction: column; border-top: 1px solid #e5e7eb;
`;

const ContactCard = styled(motion.a)`
display: flex; gap: 20px; align-items: center; padding: 24px 8px; border-bottom: 1px solid #e5e7eb; color: #18181b; transition: background .2s; &::after { content: "↗"; margin-left: auto; color: #64748b; font-size: 1.4rem; } &:hover { background: #f8fafc; }
`;

const IconWrap = styled.div`
  color: #2563eb; font-size: 1.2rem; flex-shrink: 0;
`;

const CardInfo = styled.div`
  text-align: left;
`;

const CardLabel = styled.p`
  color: #64748b; font-size: .65rem; text-transform: uppercase; letter-spacing: .12em; margin-bottom: 5px;
`;

const CardValue = styled.p`
  font-size: .9rem; color: #334155; font-weight: 600; overflow-wrap: anywhere;
`;

const CopyButton = styled.button`
justify-self: start; margin-top: 0; padding: 12px 20px; border: 1px solid #e2e8f0; border-radius: 8px; color: #334155; background: white; cursor: pointer; &:hover { border-color: #a21caf; color: #a21caf; }
`;
const ContactSection = () => {
  const [copyStatus, setCopyStatus] = useState("");
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("akakak695@naver.com");
      setCopyStatus("이메일 주소를 복사했습니다.");
    } catch {
      setCopyStatus("복사할 수 없습니다. 위 이메일 주소를 선택해 복사해 주세요.");
    }
  };
  return (
    <Section id="contact" tabIndex={-1}>
      <Inner>
        <div><SectionLabel>04 / CONTACT</SectionLabel>
        <Heading>
          다음 이야기는,<br />함께 만들어요.
        </Heading>
        <SubText>
          새로운 기회와 협업을 언제나 환영합니다.<br />
          아래 채널로 편하게 연락주세요.
        </SubText></div>

        <CardRow>
          <ContactCard
            href="mailto:akakak695@naver.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
            viewport={{ once: true }}
          >
            <IconWrap><FiMail size={19} /></IconWrap>
            <CardInfo>
              <CardLabel>Email</CardLabel>
              <CardValue>akakak695@naver.com</CardValue>
            </CardInfo>
          </ContactCard>

          <ContactCard
            href="https://github.com/susuholee"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <IconWrap><FaGithub size={19} /></IconWrap>
            <CardInfo>
              <CardLabel>GitHub</CardLabel>
              <CardValue>susuholee</CardValue>
            </CardInfo>
          </ContactCard>

          <ContactCard
            href="https://simplecoding77.tistory.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <IconWrap><FiExternalLink size={19} /></IconWrap>
            <CardInfo>
              <CardLabel>Blog</CardLabel>
              <CardValue>티스토리</CardValue>
            </CardInfo>
          </ContactCard>
        </CardRow>
        <CopyButton onClick={copyEmail}>이메일 주소 복사</CopyButton>
        <p role="status" style={{ minHeight: 28, marginTop: 12, color: "#64748b", fontSize: ".85rem" }}>{copyStatus}</p>
      </Inner>
    </Section>
  );
};

export default ContactSection;
