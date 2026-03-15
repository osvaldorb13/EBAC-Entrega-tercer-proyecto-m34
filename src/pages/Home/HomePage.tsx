import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addItem, selectCartCount } from "../../store/slices/cartSlice";
import { selectAllProducts } from "../../store/slices/productsSlice";
import {
  PageWrapper,
  Header,
  HeaderInner,
  BrandName,
  CartButton,
  CartBadge,
  Main,
  CategoriesWrapper,
  CategoriesScroll,
  CategoryTab,
  Editorial,
  EditorialEyebrow,
  EditorialTitle,
  ProductGrid,
  ProductCard,
  ProductImageWrapper,
  ProductImage,
  AddButton,
  ProductName,
  ProductCategory,
  ProductPrice,
  BottomNav,
  BottomNavInner,
  NavItem,
  SideNav,
  SideNavItem,
} from "./HomePage.styles";

const CATEGORIES = ["Coleccion", "Fragancias", "Marroquineria", "Sastreria"];

function HomePage() {
  const [activeCategory, setActiveCategory] = useState("Coleccion");
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const products = useAppSelector(selectAllProducts);

  const filteredProducts =
    activeCategory === "Coleccion"
      ? products
      : products.filter((p) => p.tab === activeCategory);

  return (
    <PageWrapper>
      <Header>
        <HeaderInner>
          <BrandName>Luxury Men</BrandName>
          <CartButton type="button" onClick={() => navigate("/carrito")}>
            <span className="material-symbols-outlined">shopping_bag</span>
            {cartCount > 0 && <CartBadge>{cartCount}</CartBadge>}
          </CartButton>
        </HeaderInner>
      </Header>

      {/* Navegación lateral — solo visible en desktop */}
      <SideNav>
        <SideNavItem to="/" $active={location.pathname === "/"}>
          <span className="material-symbols-outlined">home</span>
          <span>Inicio</span>
        </SideNavItem>
        <SideNavItem to="#" $active={false}>
          <span className="material-symbols-outlined">search</span>
          <span>Explorar</span>
        </SideNavItem>
        <SideNavItem to="#" $active={false}>
          <span className="material-symbols-outlined">favorite</span>
          <span>Deseos</span>
        </SideNavItem>
        <SideNavItem to="/login" $active={location.pathname === "/login"}>
          <span className="material-symbols-outlined">person</span>
          <span>Perfil</span>
        </SideNavItem>
      </SideNav>

      <Main>
        <CategoriesWrapper>
          <CategoriesScroll>
            {CATEGORIES.map((cat) => (
              <CategoryTab
                key={cat}
                $active={activeCategory === cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </CategoryTab>
            ))}
          </CategoriesScroll>
        </CategoriesWrapper>

        <Editorial>
          <EditorialEyebrow>Nueva Temporada</EditorialEyebrow>
          <EditorialTitle>
            La esencia del <br />
            <strong>minimalismo.</strong>
          </EditorialTitle>
        </Editorial>

        <ProductGrid>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id}>
              <ProductImageWrapper>
                <ProductImage src={product.imageUrl} alt={product.name} />
                <AddButton
                  type="button"
                  onClick={() =>
                    dispatch(
                      addItem({
                        id: product.id,
                        name: product.name,
                        variant: product.category,
                        price: product.price,
                        quantity: 1,
                        imageUrl: product.imageUrl,
                      }),
                    )
                  }
                >
                  <span className="material-symbols-outlined">add</span>
                </AddButton>
              </ProductImageWrapper>
              <ProductName>{product.name}</ProductName>
              <ProductCategory>{product.category}</ProductCategory>
              <ProductPrice>${product.price}.00</ProductPrice>
            </ProductCard>
          ))}
        </ProductGrid>
      </Main>

      <BottomNav>
        <BottomNavInner>
          <NavItem to="/" $active={location.pathname === "/"}>
            <span className="material-symbols-outlined">home</span>
            <span className="nav-label">Inicio</span>
          </NavItem>
          <NavItem to="#" $active={false}>
            <span className="material-symbols-outlined">search</span>
            <span className="nav-label">Explorar</span>
          </NavItem>
          <NavItem to="#" $active={false}>
            <span className="material-symbols-outlined">favorite</span>
            <span className="nav-label">Deseos</span>
          </NavItem>
          <NavItem to="#" $active={false}>
            <span className="material-symbols-outlined">person</span>
            <span className="nav-label">Perfil</span>
          </NavItem>
        </BottomNavInner>
      </BottomNav>
    </PageWrapper>
  );
}

export default HomePage;
