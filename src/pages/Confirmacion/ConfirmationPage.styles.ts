import styled from "styled-components";

// ============================================================
// LAYOUT GENERAL
// ============================================================

export const PageWrapper = styled.div`
  background-color: #f7f4ef;
  min-height: 100dvh;
  max-width: 448px;
  margin: 0 auto;
`;

// ============================================================
// HEADER STICKY
// ============================================================

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background-color: rgba(247, 244, 239, 0.8);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(26, 26, 26, 0.05);
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.charcoal};
  display: flex;
  align-items: center;

  span.material-symbols-outlined {
    font-size: 24px;
  }
`;

export const HeaderLabel = styled.span`
  flex: 1;
  text-align: center;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-weight: 600;
  color: rgba(26, 26, 26, 0.6);
`;

export const HeaderSpacer = styled.div`
  width: 24px;
`;

// ============================================================
// CONTENIDO PRINCIPAL
// ============================================================

export const Main = styled.main`
  padding: 0 24px 80px;
`;

// ============================================================
// SECCION DE EXITO
// ============================================================

export const SuccessSection = styled.div`
  padding: 48px 0 40px;
  text-align: center;
`;

export const CheckCircle = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 1px solid rgba(26, 26, 26, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;

  span.material-symbols-outlined {
    font-size: 32px;
    color: ${({ theme }) => theme.colors.charcoal};
  }
`;

export const SuccessTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.25rem;
  font-weight: 500;
  line-height: 1.2;
  margin-bottom: 12px;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const OrderNumber = styled.p`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba(26, 26, 26, 0.5);
`;

// ============================================================
// CARD DE ENTREGA
// ============================================================

export const DeliveryCard = styled.div`
  margin-bottom: 40px;
  padding: 24px;
  border: 1px solid rgba(26, 26, 26, 0.1);
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  gap: 16px;

  span.material-symbols-outlined {
    font-size: 24px;
    color: rgba(26, 26, 26, 0.7);
    flex-shrink: 0;
  }
`;

export const DeliveryInfo = styled.div``;

export const DeliveryTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 4px;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const DeliveryDates = styled.p`
  font-size: 0.875rem;
  color: rgba(26, 26, 26, 0.6);
  line-height: 1.5;
`;

// ============================================================
// SECCIONES DE CONTENIDO
// ============================================================

export const ContentSections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const Section = styled.section``;

export const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.charcoal};
  border-bottom: 1px solid rgba(26, 26, 26, 0.1);
  padding-bottom: 8px;
  margin-bottom: 24px;
`;

// ============================================================
// LISTA DE PRODUCTOS
// ============================================================

export const ProductList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const ProductRow = styled.div`
  display: flex;
  gap: 16px;
`;

export const ProductImage = styled.img`
  width: 80px;
  height: 96px;
  object-fit: cover;
  flex-shrink: 0;
  background-color: rgba(26, 26, 26, 0.05);
`;

export const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 4px 0;
`;

export const ProductName = styled.h4`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const ProductVariant = styled.p`
  font-size: 10px;
  color: rgba(26, 26, 26, 0.5);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: 4px;
`;

export const ProductBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

export const ProductQty = styled.span`
  font-size: 10px;
  color: rgba(26, 26, 26, 0.5);
`;

export const ProductPrice = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.charcoal};
`;

// ============================================================
// DETALLES EN 2 COLUMNAS
// ============================================================

export const DetailsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(26, 26, 26, 0.1);
`;

export const DetailBlock = styled.div``;

export const DetailLabel = styled.h3`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-weight: 700;
  color: rgba(26, 26, 26, 0.4);
  margin-bottom: 12px;
`;

export const DetailText = styled.p`
  font-size: 0.875rem;
  line-height: 1.7;
  color: rgba(26, 26, 26, 0.7);
`;

// ============================================================
// TOTALES
// ============================================================

export const TotalsSection = styled.section`
  padding-top: 32px;
  border-top: 1px solid rgba(26, 26, 26, 0.1);
`;

export const TotalRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
`;

export const TotalRowLabel = styled.span`
  color: rgba(26, 26, 26, 0.6);
`;

export const FreeShipping = styled.span`
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #16a34a;
`;

export const GrandTotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 0.875rem;
  padding-top: 16px;
  margin-top: 16px;
  border-top: 1px solid rgba(26, 26, 26, 0.05);
`;

export const GrandTotalLabel = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const GrandTotalValue = styled.span`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.charcoal};
`;

// ============================================================
// BOTONES CTA
// ============================================================

export const CTASection = styled.div`
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const PrimaryButton = styled.button`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.charcoal};
  color: white;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  padding: 20px 24px;
  border: none;
  border-radius: 2px;
  cursor: pointer;
`;

export const SecondaryButton = styled.button`
  width: 100%;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.charcoal};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  padding: 20px 24px;
  border: 1px solid rgba(26, 26, 26, 0.1);
  border-radius: 2px;
  cursor: pointer;
`;

// ============================================================
// NOTA EDITORIAL
// ============================================================

export const EditorialNote = styled.div`
  margin-top: 64px;
  text-align: center;
  padding-bottom: 40px;
`;

export const EditorialText = styled.p`
  font-size: 10px;
  color: rgba(26, 26, 26, 0.4);
  font-style: italic;
  font-weight: 300;
  line-height: 1.8;
`;
