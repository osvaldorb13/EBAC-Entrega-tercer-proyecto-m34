import styled from "styled-components";
import { Link } from "react-router";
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
    max-width: 900px;
  `}
`;

// ============================================================
// HEADER
// ============================================================

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32px 24px 16px;
`;

export const BackButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.charcoal};

  span.material-symbols-outlined {
    font-size: 22px;
  }
`;

export const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const Spacer = styled.div`
  width: 24px;
`;

// ============================================================
// LISTA DE ITEMS
// ============================================================

export const Main = styled.main`
  flex: 1;
  padding: 8px 24px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${media.md`
    padding: 8px 32px 0;
  `}

  ${media.lg`
    padding: 8px 48px 0;
  `}
`;

export const CartItem = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px;
  background-color: white;
  border-radius: 12px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
`;

export const ItemImage = styled.img`
  width: 96px;
  height: 96px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`;

export const ItemBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const ItemTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

export const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ItemName = styled.p`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.charcoal};
  line-height: 1.3;
`;

export const ItemVariant = styled.p`
  font-size: 10px;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

export const RemoveButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #94a3b8;
  padding: 0;
  line-height: 1;

  span.material-symbols-outlined {
    font-size: 20px;
  }
`;

export const ItemBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #f8fafc;
  border: 1px solid #f1f5f9;
  border-radius: 9999px;
  padding: 4px 12px;
`;

export const QuantityButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.charcoal};
  padding: 0;

  span.material-symbols-outlined {
    font-size: 18px;
  }
`;

export const QuantityValue = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  width: 16px;
  text-align: center;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const ItemPrice = styled.p`
  font-size: 0.875rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.charcoal};
`;

// ============================================================
// LINK CONTINUAR COMPRANDO
// ============================================================

export const ContinueLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 0;
  font-size: 0.875rem;
  font-weight: 500;
  color: #64748b;
  text-decoration: none;

  span.material-symbols-outlined {
    font-size: 16px;
  }
`;

// ============================================================
// RESUMEN
// ============================================================

export const Summary = styled.section`
  background-color: white;
  padding: 32px;
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.05);
  border-top: 1px solid #f1f5f9;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const SummaryRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
  color: #64748b;
`;

export const SummaryValue = styled.span`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
`;

export const TotalLabel = styled.span`
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const TotalValue = styled.span`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

export const CheckoutButton = styled.button`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  padding: 16px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(236, 91, 19, 0.2);
`;

// ============================================================
// BARRA DE NAVEGACION INFERIOR
// ============================================================

export const BottomNav = styled.nav`
  display: flex;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid #f1f5f9;
  background-color: white;
  padding: 12px 24px;
`;

export const NavItem = styled(Link)<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-decoration: none;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : "#94a3b8"};

  span.material-symbols-outlined {
    font-size: 24px;
    font-variation-settings: ${({ $active }) =>
      $active ? "'FILL' 1" : "'FILL' 0"};
  }

  span.nav-label {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;
