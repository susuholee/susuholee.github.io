import styled from "styled-components";

const FooterWrapper = styled.footer`
  background: #f8fafc; color: #64748b; border-top: 1px solid #e2e8f0; padding: 24px; text-align: center; font-size: .75rem;
`;

const Footer = () => {
  return (
    <FooterWrapper>
      © {new Date().getFullYear()} 이수호. All rights reserved.
    </FooterWrapper>
  );
};

export default Footer;
