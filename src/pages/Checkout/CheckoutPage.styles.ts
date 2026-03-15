import styled from "styled-components";
import { media } from "../../styles/media";

// ============================================================
// LAYOUT GENERAL
// ============================================================

export const PageWrapper = styled.div`
  background-color: #f8f6f6;
  min-height: 100dvh;
  max-width: 448px;
  margin: 0 auto;
  position: relative;

  ${media.md`
    max-width: 768px;
  `}

  ${media.lg`
    max-width: 1100px;
  `}
`;

// ============================================================
// HEADER STICKY
// ============================================================

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  padding-bottom: 8px;
  position: sticky;
  top: 0;
  background-color: rgba(248, 246, 246, 0.9);
  backdrop-filter: blur(12px);
  z-index: 10;
  border-bottom: 1px solid rgba(26, 26, 26, 0.05);
`;

export const BackButton = styled.button`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.charcoal};
  flex-shrink: 0;

  span.material-symbols-outlined {
    font-size: 24px;
  }
`;

export const HeaderTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.checkout};
  font-style: italic;
  font-size: 1.25rem;
  font-weight: 400;
  flex: 1;
  text-align: center;
  padding-right: 40px;
  color: ${({ theme }) => theme.colors.charcoal};
`;

// ============================================================
// BARRA DE PROGRESO
// ============================================================

export const ProgressTrack = styled.div`
  width: 100%;
  height: 2px;
  background-color: rgba(26, 26, 26, 0.05);
`;

export const ProgressFill = styled.div`
  height: 100%;
  width: 66.66%;
  background-color: ${({ theme }) => theme.colors.primary};
`;

// ============================================================
// CONTENIDO PRINCIPAL
// ============================================================

export const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 32px 24px;
`;

// ============================================================
// SECCIONES
// ============================================================

export const Section = styled.section``;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`;

export const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.checkout};
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.charcoal};
  margin-bottom: 24px;
`;

export const LockIcon = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 20px;
`;

// ============================================================
// CAMPOS DE FORMULARIO
// ============================================================

export const FieldsGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-weight: 600;
  color: rgba(26, 26, 26, 0.5);
  margin-bottom: 0;
`;

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  border: none;
  border-bottom: 1px solid #d1d1d1;
  background-color: transparent;
  padding: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.charcoal};
  outline: none;
  border-radius: 0;

  &:focus {
    border-bottom-color: ${({ theme }) => theme.colors.primary};
  }

  &::placeholder {
    color: rgba(26, 26, 26, 0.25);
  }
`;

// ============================================================
// SECCION DE PAGO
// ============================================================

export const PaymentBox = styled.div`
  border: 1px solid rgba(26, 26, 26, 0.1);
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const SavePaymentButton = styled.button`
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba(26, 26, 26, 0.6);
  background: none;
  border: 1px solid rgba(26, 26, 26, 0.2);
  border-radius: 8px;
  cursor: pointer;

  span.material-symbols-outlined {
    font-size: 18px;
  }
`;

// ============================================================
// RESUMEN DE ORDEN
// ============================================================

export const OrderSection = styled.section`
  border-top: 1px solid rgba(26, 26, 26, 0.1);
  padding-top: 32px;
`;

export const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 32px;
`;

export const OrderItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const OrderItemImage = styled.img`
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
  background-color: rgba(26, 26, 26, 0.05);
`;

export const OrderItemInfo = styled.div`
  flex: 1;
`;

export const OrderItemName = styled.p`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const OrderItemVariant = styled.p`
  font-size: 10px;
  color: rgba(26, 26, 26, 0.5);
  margin-top: 2px;
`;

export const OrderItemPrice = styled.p`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const Totals = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
`;

export const TotalLabel = styled.span`
  color: rgba(26, 26, 26, 0.6);
`;

export const TotalValue = styled.span`
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const GrandTotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 1.125rem;
  font-weight: 700;
  margin-top: 8px;
  padding-top: 16px;
  border-top: 1px solid rgba(26, 26, 26, 0.05);
`;

export const GrandTotalLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.checkout};
  font-style: italic;
  font-weight: 400;
`;

// ============================================================
// BOTON CONFIRMAR
// ============================================================

export const ConfirmButton = styled.button`
  margin-top: 32px;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  padding: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(236, 91, 19, 0.2);
`;

export const LegalText = styled.p`
  text-align: center;
  margin-top: 24px;
  font-size: 10px;
  color: rgba(26, 26, 26, 0.4);
  padding: 0 32px;
  line-height: 1.6;
`;

export const BottomSpacer = styled.div`
  height: 32px;
`;

// ============================================================
// LAYOUT DOS COLUMNAS — solo en desktop (lg+)
// ============================================================
export const CheckoutLayout = styled.div`
  display: block;

  ${media.lg`
    display: grid;
    grid-template-columns: 1fr 400px;
    gap: 48px;
    padding: 32px 48px;
    align-items: start;
  `}
`;

export const CheckoutSummaryPanel = styled.div`
  ${media.lg`
    position: sticky;
    top: 100px;
    background: white;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    padding: 32px;
  `}
`;
