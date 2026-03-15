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

  ${media.md`
    max-width: 480px;
  `}

  ${media.lg`
    max-width: 480px;
    justify-content: center;
  `}
`;

// ============================================================
// BARRA SUPERIOR
// ============================================================

export const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 48px 24px 0;
`;

export const BackButton = styled.button`
  color: ${({ theme }) => theme.colors.charcoal};
  display: flex;
  align-items: center;
`;

export const TopBarTitle = styled.span`
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const Spacer = styled.div`
  width: 24px;
`;

// ============================================================
// TITULO
// ============================================================

export const TitleSection = styled.div`
  padding: 48px 32px 0;
`;

export const Title = styled.h2`
  font-size: 1.875rem;
  font-weight: 300;
  letter-spacing: -0.025em;
  color: ${({ theme }) => theme.colors.charcoal};
  margin-bottom: 8px;
`;

export const Subtitle = styled.p`
  font-size: 0.875rem;
  color: rgba(26, 26, 26, 0.6);
`;

// ============================================================
// FORMULARIO
// ============================================================

export const Main = styled.main`
  flex: 1;
  padding: 32px;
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
  color: rgba(26, 26, 26, 0.5);
  font-weight: 700;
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
  outline: none;
  transition: border-color 0.2s;

  &::placeholder {
    color: rgba(26, 26, 26, 0.2);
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
  color: rgba(26, 26, 26, 0.4);
  display: flex;
  align-items: center;
  font-size: 18px;
`;

// ============================================================
// TERMINOS Y CONDICIONES
// ============================================================

export const CheckboxRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding-top: 8px;
`;

export const Checkbox = styled.input`
  margin-top: 2px;
  width: 16px;
  height: 16px;
  border-radius: 2px;
  accent-color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  flex-shrink: 0;
`;

export const CheckboxText = styled.p`
  font-size: 11px;
  line-height: 1.6;
  color: rgba(26, 26, 26, 0.6);
`;

export const TermsLink = styled.a`
  text-decoration: underline;
  color: ${({ theme }) => theme.colors.charcoal};
`;

// ============================================================
// ACCIONES
// ============================================================

export const SubmitButton = styled.button`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: 20px 0;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: 4px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  transition: opacity 0.2s;
  margin-top: 24px;

  &:hover {
    opacity: 0.9;
  }
`;

export const LoginRow = styled.p`
  text-align: center;
  font-size: 0.875rem;
  color: rgba(26, 26, 26, 0.6);
  padding: 16px 0 48px;
`;

export const LoginLink = styled(Link)`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  margin-left: 4px;

  &:hover {
    text-decoration: underline;
  }
`;

// ============================================================
// PIE DE PAGINA DECORATIVO
// ============================================================

export const FooterDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 32px;
  padding: 0 32px 32px;
`;

export const Dot = styled.div`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: rgba(236, 91, 19, 0.3);
`;
