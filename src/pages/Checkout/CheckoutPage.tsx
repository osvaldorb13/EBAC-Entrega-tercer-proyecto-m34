import { useState } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  selectCartItems,
  selectCartTotal,
  clearCart,
} from "../../store/slices/cartSlice";
import { placeOrder } from "../../store/slices/checkoutSlice";
import { addOrder } from "../../store/slices/orderSlice";
import {
  PageWrapper,
  Header,
  BackButton,
  HeaderTitle,
  ProgressTrack,
  ProgressFill,
  Main,
  Section,
  SectionHeader,
  SectionTitle,
  LockIcon,
  FieldsGroup,
  FieldGrid,
  Field,
  Label,
  Input,
  PaymentBox,
  SavePaymentButton,
  OrderSection,
  OrderItems,
  OrderItem,
  OrderItemImage,
  OrderItemInfo,
  OrderItemName,
  OrderItemVariant,
  OrderItemPrice,
  Totals,
  TotalRow,
  TotalLabel,
  TotalValue,
  GrandTotalRow,
  GrandTotalLabel,
  ConfirmButton,
  LegalText,
  BottomSpacer,
  CheckoutLayout,
  CheckoutSummaryPanel,
} from "./CheckoutPage.styles";

function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotal);

  const [shippingForm, setShippingForm] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: "",
    nameOnCard: "",
    exp: "",
    cvv: "",
  });

  const handleShipping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
  };

  const handlePayment = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
  };

  const handleConfirm = () => {
    const last4 = paymentForm.cardNumber.replace(/\s/g, "").slice(-4) || "0000";
    const orderNumber = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const today = new Date().toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    dispatch(
      placeOrder({
        number: orderNumber,
        items: cartItems,
        subtotal,
        shipping: shippingForm,
        paymentLast4: last4,
      }),
    );

    dispatch(
      addOrder({
        number: orderNumber,
        date: today,
        items: cartItems,
        subtotal,
      }),
    );

    dispatch(clearCart());
    navigate("/confirmacion");
  };

  return (
    <PageWrapper>
      <Header>
        <BackButton type="button" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back</span>
        </BackButton>
        <HeaderTitle>Checkout</HeaderTitle>
      </Header>

      <ProgressTrack>
        <ProgressFill />
      </ProgressTrack>

      <Main>
        <CheckoutLayout>
          {/* Columna izquierda: formularios */}
          <div>
            <Section>
              <SectionTitle>Shipping Address</SectionTitle>
              <FieldsGroup>
                <Field>
                  <Label>Full Name</Label>
                  <Input
                    name="fullName"
                    value={shippingForm.fullName}
                    onChange={handleShipping}
                    placeholder="Alexander Sterling"
                  />
                </Field>
                <Field>
                  <Label>Address</Label>
                  <Input
                    name="address"
                    value={shippingForm.address}
                    onChange={handleShipping}
                    placeholder="14 Savile Row"
                  />
                </Field>
                <FieldGrid>
                  <Field>
                    <Label>City</Label>
                    <Input
                      name="city"
                      value={shippingForm.city}
                      onChange={handleShipping}
                      placeholder="London"
                    />
                  </Field>
                  <Field>
                    <Label>State</Label>
                    <Input
                      name="state"
                      value={shippingForm.state}
                      onChange={handleShipping}
                      placeholder="Greater London"
                    />
                  </Field>
                </FieldGrid>
                <FieldGrid>
                  <Field>
                    <Label>Zip</Label>
                    <Input
                      name="zip"
                      value={shippingForm.zip}
                      onChange={handleShipping}
                      placeholder="W1S 3JN"
                    />
                  </Field>
                  <Field>
                    <Label>Country</Label>
                    <Input
                      name="country"
                      value={shippingForm.country}
                      onChange={handleShipping}
                      placeholder="United Kingdom"
                    />
                  </Field>
                </FieldGrid>
              </FieldsGroup>
            </Section>

            <Section>
              <SectionHeader>
                <SectionTitle>Payment Method</SectionTitle>
                <LockIcon className="material-symbols-outlined">lock</LockIcon>
              </SectionHeader>
              <PaymentBox>
                <Field>
                  <Label>Card Number</Label>
                  <Input
                    name="cardNumber"
                    value={paymentForm.cardNumber}
                    onChange={handlePayment}
                    placeholder="#### #### #### ####"
                  />
                </Field>
                <Field>
                  <Label>Name on Card</Label>
                  <Input
                    name="nameOnCard"
                    value={paymentForm.nameOnCard}
                    onChange={handlePayment}
                    placeholder="ALEXANDER STERLING"
                  />
                </Field>
                <FieldGrid>
                  <Field>
                    <Label>Exp</Label>
                    <Input
                      name="exp"
                      value={paymentForm.exp}
                      onChange={handlePayment}
                      placeholder="MM/YY"
                    />
                  </Field>
                  <Field>
                    <Label>CVV</Label>
                    <Input
                      name="cvv"
                      value={paymentForm.cvv}
                      onChange={handlePayment}
                      placeholder="***"
                    />
                  </Field>
                </FieldGrid>
              </PaymentBox>
              <SavePaymentButton type="button">
                <span className="material-symbols-outlined">bookmark</span>
                Guardar metodo de pago
              </SavePaymentButton>
            </Section>
          </div>

          {/* Columna derecha: resumen del pedido */}
          <CheckoutSummaryPanel>
            <OrderSection>
              <SectionTitle style={{ marginBottom: "24px" }}>
                Order Summary
              </SectionTitle>
              <OrderItems>
                {cartItems.map((item) => (
                  <OrderItem key={item.id}>
                    <OrderItemImage src={item.imageUrl} alt={item.name} />
                    <OrderItemInfo>
                      <OrderItemName>{item.name}</OrderItemName>
                      <OrderItemVariant>{item.variant}</OrderItemVariant>
                    </OrderItemInfo>
                    <OrderItemPrice>
                      ${(item.price * item.quantity).toFixed(2)}
                    </OrderItemPrice>
                  </OrderItem>
                ))}
              </OrderItems>

              <Totals>
                <TotalRow>
                  <TotalLabel>Subtotal</TotalLabel>
                  <TotalValue>${subtotal.toFixed(2)}</TotalValue>
                </TotalRow>
                <TotalRow>
                  <TotalLabel>Shipping</TotalLabel>
                  <TotalValue style={{ color: "#ec5b13", fontWeight: 500 }}>
                    Free
                  </TotalValue>
                </TotalRow>
                <GrandTotalRow>
                  <GrandTotalLabel>Total</GrandTotalLabel>
                  <span>${subtotal.toFixed(2)}</span>
                </GrandTotalRow>
              </Totals>

              <ConfirmButton type="button" onClick={handleConfirm}>
                Confirmar compra
              </ConfirmButton>

              <LegalText>
                Al confirmar tu compra, aceptas nuestros Terminos de Servicio y
                Politica de Privacidad.
              </LegalText>
            </OrderSection>
          </CheckoutSummaryPanel>
        </CheckoutLayout>
      </Main>

      <BottomSpacer />
    </PageWrapper>
  );
}

export default CheckoutPage;
