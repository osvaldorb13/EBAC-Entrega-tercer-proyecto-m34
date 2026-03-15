import styled from "styled-components";
import { Link } from "react-router";
import { media } from "../../styles/media";

// ============================================================
// LAYOUT
// ============================================================

export const PageContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  width: 100%;
  max-width: 448px;
  margin: 0 auto;
  padding: 32px;
  padding-bottom: 88px;

  ${media.md`
    max-width: 480px;
  `}

  ${media.lg`
    max-width: 480px;
    justify-content: center;
  `}
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 80px;
  padding-bottom: 64px;
`;

export const Main = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
`;

// ============================================================
// LOGO
// ============================================================

export const BrandName = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 3rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const BrandSubtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-style: italic;
  font-size: 0.875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-top: 8px;
  color: #64748b;
`;

// ============================================================
// FORMULARIO
// ============================================================

export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

export const FieldsGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const Label = styled.label`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #94a3b8;
  font-weight: 500;
  margin-bottom: 4px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 0;
  border: none;
  border-bottom: 1px solid #d1d5db;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.charcoal};
  font-family: inherit;
  font-size: 1rem;
  font-weight: 300;
  letter-spacing: 0.025em;
  outline: none;
  transition: border-color 0.2s;

  &::placeholder {
    color: #cbd5e1;
  }

  &:focus {
    border-bottom-color: ${({ theme }) => theme.colors.charcoal};
  }

  &:focus::placeholder {
    opacity: 0;
  }
`;

export const PasswordWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  ${Input} {
    padding-right: 36px;
  }
`;

export const ToggleButton = styled.button`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  display: flex;
  align-items: center;
  font-size: 18px;
`;

export const ForgotRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
`;

export const ForgotLink = styled.a`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #94a3b8;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.charcoal};
  }
`;

// ============================================================
// ACCIONES
// ============================================================

export const SubmitButton = styled.button`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.charcoal};
  color: ${({ theme }) => theme.colors.cream};
  padding: 20px 0;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  font-size: 0.75rem;
  font-weight: 600;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

export const RegisterRow = styled.p`
  text-align: center;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #64748b;
  font-weight: 300;
`;

export const RegisterLink = styled(Link)`
  font-weight: 700;
  border-bottom: 1px solid rgba(26, 26, 26, 0.3);
  padding-bottom: 2px;
`;

// ============================================================
// PIE DE PAGINA
// ============================================================

export const Footer = styled.footer`
  padding-bottom: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

export const Divider = styled.div`
  height: 1px;
  width: 32px;
  background-color: #cbd5e1;
`;

export const FooterIcons = styled.div`
  display: flex;
  gap: 24px;
`;

export const IconLink = styled.a`
  color: #94a3b8;
  display: flex;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.charcoal};
  }
`;

// ============================================================
// BARRA DE NAVEGACION INFERIOR
// ============================================================

export const BottomNav = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 448px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #e2e8f0;
  background-color: ${({ theme }) => theme.colors.cream};
  padding: 16px 32px;
  z-index: 10;

  ${media.md`
    max-width: 480px;
  `}

  ${media.lg`
    display: none;
  `}
`;

export const NavItem = styled(Link)<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.charcoal : "#94a3b8"};
`;
