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
    max-width: 1200px;
    display: grid;
    grid-template-columns: 240px 1fr;
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "header header"
      "sidenav main";
  `}
`;

// ============================================================
// HEADER FIJO
// ============================================================

export const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background-color: rgba(248, 246, 246, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e2e8f0;
  max-width: 448px;
  margin: 0 auto;

  ${media.md`
    max-width: 768px;
  `}

  ${media.lg`
    max-width: 1200px;
    grid-area: header;
    position: sticky;
    top: 0;
  `}
`;

export const HeaderInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 64px;

  ${media.lg`
    padding: 0 48px;
    height: 72px;
  `}
`;

export const BrandName = styled.h1`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.charcoal};
`;

export const CartButton = styled.button`
  position: relative;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;

  span.material-symbols-outlined {
    font-size: 24px;
    color: ${({ theme }) => theme.colors.charcoal};
  }
`;

export const CartBadge = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 16px;
  height: 16px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  font-size: 10px;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// ============================================================
// CONTENIDO PRINCIPAL
// ============================================================

export const Main = styled.main`
  padding-top: 80px;
  padding-bottom: 96px;

  ${media.lg`
    grid-area: main;
    padding-top: 0;
    padding-bottom: 48px;
  `}
`;

// ============================================================
// CATEGORIAS
// ============================================================

export const CategoriesWrapper = styled.div`
  padding: 0 24px;
  margin-bottom: 32px;
  border-bottom: 1px solid #e2e8f0;

  ${media.md`
    padding: 0 32px;
  `}

  ${media.lg`
    padding: 0 48px;
  `}
`;

export const CategoriesScroll = styled.div`
  display: flex;
  gap: 24px;
  overflow-x: auto;
  padding: 8px 0;

  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

export const CategoryTab = styled.button<{ $active: boolean }>`
  background: none;
  border: none;
  border-bottom: 2px solid
    ${({ $active, theme }) => ($active ? theme.colors.primary : "transparent")};
  padding-bottom: 8px;
  white-space: nowrap;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : "#94a3b8"};
  transition:
    color 0.2s,
    border-color 0.2s;
`;

// ============================================================
// SECCION EDITORIAL
// ============================================================

export const Editorial = styled.div`
  padding: 0 24px;
  margin-bottom: 40px;

  ${media.md`
    padding: 0 32px;
    margin-bottom: 56px;
  `}

  ${media.lg`
    padding: 0 48px;
    margin-bottom: 64px;
  `}
`;

export const EditorialEyebrow = styled.p`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: #94a3b8;
  margin-bottom: 8px;
`;

export const EditorialTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.875rem;
  font-weight: 300;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.charcoal};

  strong {
    font-weight: 700;
  }

  ${media.md`
    font-size: 2.5rem;
  `}

  ${media.lg`
    font-size: 3rem;
  `}
`;

// ============================================================
// GRID DE PRODUCTOS
// ============================================================

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px 16px;
  padding: 0 24px;

  ${media.md`
    grid-template-columns: repeat(3, 1fr);
    gap: 40px 24px;
    padding: 0 32px;
  `}

  ${media.lg`
    grid-template-columns: repeat(4, 1fr);
    gap: 48px 24px;
    padding: 0 48px;
  `}
`;

export const ProductCard = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ProductImageWrapper = styled.div`
  position: relative;
  aspect-ratio: 3 / 4;
  margin-bottom: 16px;
  overflow: hidden;
  border-radius: 8px;
  background-color: white;
  border: 1px solid #f1f5f9;
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform 0.5s ease;

  ${ProductImageWrapper}:hover & {
    transform: scale(1.05);
  }
`;

export const AddButton = styled.button`
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.92);
  border: 1px solid #f1f5f9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  span.material-symbols-outlined {
    font-size: 18px;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const ProductName = styled.h3`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.charcoal};
  margin-bottom: 4px;
`;

export const ProductCategory = styled.p`
  font-size: 10px;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
`;

export const ProductPrice = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.charcoal};
`;

// ============================================================
// BARRA DE NAVEGACION INFERIOR
// ============================================================

export const BottomNav = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background-color: #f8f6f6;
  border-top: 1px solid #e2e8f0;
  max-width: 448px;
  margin: 0 auto;

  ${media.md`
    max-width: 768px;
  `}

  ${media.lg`
    display: none;
  `}
`;

export const BottomNavInner = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 12px 16px;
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

// ============================================================
// NAVEGACION LATERAL — solo visible en desktop (lg+)
// ============================================================

export const SideNav = styled.nav`
  display: none;

  ${media.lg`
    display: flex;
    grid-area: sidenav;
    flex-direction: column;
    padding: 48px 24px;
    gap: 8px;
    border-right: 1px solid #e2e8f0;
    position: sticky;
    top: 72px;
    height: calc(100dvh - 72px);
    overflow-y: auto;
  `}
`;

export const SideNavItem = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  text-decoration: none;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : "#94a3b8"};
  background-color: ${({ $active }) =>
    $active ? "rgba(236, 91, 19, 0.08)" : "transparent"};
  transition:
    background-color 0.2s,
    color 0.2s;

  span.material-symbols-outlined {
    font-size: 20px;
    font-variation-settings: ${({ $active }) =>
      $active ? "'FILL' 1" : "'FILL' 0"};
  }

  &:hover {
    background-color: rgba(236, 91, 19, 0.06);
    color: ${({ theme }) => theme.colors.primary};
  }
`;
