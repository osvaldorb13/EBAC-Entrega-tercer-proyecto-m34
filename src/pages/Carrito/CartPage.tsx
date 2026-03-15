import { useNavigate, useLocation } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

import {
  selectCartItems,
  selectCartTotal,
  removeItem,
  incrementQuantity,
  decrementQuantity,
} from "../../store/slices/cartSlice";
import {
  PageWrapper,
  Header,
  BackButton,
  Title,
  Spacer,
  Main,
  CartItem,
  ItemImage,
  ItemBody,
  ItemTop,
  ItemInfo,
  ItemName,
  ItemVariant,
  RemoveButton,
  ItemBottom,
  QuantityControl,
  QuantityButton,
  QuantityValue,
  ItemPrice,
  ContinueLink,
  Summary,
  SummaryRows,
  SummaryRow,
  SummaryValue,
  TotalRow,
  TotalLabel,
  TotalValue,
  CheckoutButton,
  BottomNav,
  NavItem,
} from "./CartPage.styles";

function CartPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotal);

  return (
    <PageWrapper>
      <Header>
        <BackButton type="button" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </BackButton>
        <Title>Mi Carrito</Title>
        <Spacer />
      </Header>

      <Main>
        {cartItems.map((item) => (
          <CartItem key={item.id}>
            <ItemImage src={item.imageUrl} alt={item.name} />
            <ItemBody>
              <ItemTop>
                <ItemInfo>
                  <ItemName>{item.name}</ItemName>
                  <ItemVariant>{item.variant}</ItemVariant>
                </ItemInfo>
                <RemoveButton
                  type="button"
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  <span className="material-symbols-outlined">close</span>
                </RemoveButton>
              </ItemTop>
              <ItemBottom>
                <QuantityControl>
                  <QuantityButton
                    type="button"
                    onClick={() => dispatch(decrementQuantity(item.id))}
                  >
                    <span className="material-symbols-outlined">remove</span>
                  </QuantityButton>
                  <QuantityValue>{item.quantity}</QuantityValue>
                  <QuantityButton
                    type="button"
                    onClick={() => dispatch(incrementQuantity(item.id))}
                  >
                    <span className="material-symbols-outlined">add</span>
                  </QuantityButton>
                </QuantityControl>
                <ItemPrice>
                  ${(item.price * item.quantity).toFixed(2)}
                </ItemPrice>
              </ItemBottom>
            </ItemBody>
          </CartItem>
        ))}

        <ContinueLink to="/">
          <span className="material-symbols-outlined">arrow_back</span>
          Continuar comprando
        </ContinueLink>
      </Main>

      <Summary>
        <SummaryRows>
          <SummaryRow>
            <span>Subtotal</span>
            <SummaryValue>${subtotal.toFixed(2)}</SummaryValue>
          </SummaryRow>
          <SummaryRow>
            <span>Envio</span>
            <SummaryValue>GRATIS</SummaryValue>
          </SummaryRow>
          <TotalRow>
            <TotalLabel>Total</TotalLabel>
            <TotalValue>${subtotal.toFixed(2)}</TotalValue>
          </TotalRow>
        </SummaryRows>
        <CheckoutButton type="button" onClick={() => navigate("/checkout")}>
          Proceder al pago
        </CheckoutButton>
      </Summary>

      <BottomNav>
        <NavItem to="/" $active={location.pathname === "/"}>
          <span className="material-symbols-outlined">home</span>
          <span className="nav-label">Inicio</span>
        </NavItem>
        <NavItem to="#" $active={false}>
          <span className="material-symbols-outlined">search</span>
          <span className="nav-label">Explorar</span>
        </NavItem>
        <NavItem to="/carrito" $active={location.pathname === "/carrito"}>
          <span className="material-symbols-outlined">shopping_bag</span>
          <span className="nav-label">Carrito</span>
        </NavItem>
        <NavItem to="#" $active={false}>
          <span className="material-symbols-outlined">person</span>
          <span className="nav-label">Perfil</span>
        </NavItem>
      </BottomNav>
    </PageWrapper>
  );
}

export default CartPage;
