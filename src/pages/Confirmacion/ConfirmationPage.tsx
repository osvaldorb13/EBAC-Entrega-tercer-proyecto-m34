import { useNavigate, Navigate } from "react-router";
import { useAppSelector } from "../../store/hooks";
import { selectOrder } from "../../store/slices/checkoutSlice";
import {
  PageWrapper,
  Header,
  CloseButton,
  HeaderLabel,
  HeaderSpacer,
  Main,
  SuccessSection,
  CheckCircle,
  SuccessTitle,
  OrderNumber,
  DeliveryCard,
  DeliveryInfo,
  DeliveryTitle,
  DeliveryDates,
  ContentSections,
  Section,
  SectionTitle,
  ProductList,
  ProductRow,
  ProductImage,
  ProductInfo,
  ProductName,
  ProductVariant,
  ProductBottom,
  ProductQty,
  ProductPrice,
  DetailsGrid,
  DetailBlock,
  DetailLabel,
  DetailText,
  TotalsSection,
  TotalRows,
  TotalRow,
  TotalRowLabel,
  FreeShipping,
  GrandTotalRow,
  GrandTotalLabel,
  GrandTotalValue,
  CTASection,
  PrimaryButton,
  SecondaryButton,
  EditorialNote,
  EditorialText,
} from "./ConfirmationPage.styles";

function ConfirmationPage() {
  const navigate = useNavigate();
  const order = useAppSelector(selectOrder);

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <PageWrapper>
      <Header>
        <CloseButton type="button" onClick={() => navigate("/")}>
          <span className="material-symbols-outlined">close</span>
        </CloseButton>
        <HeaderLabel>Confirmacion</HeaderLabel>
        <HeaderSpacer />
      </Header>

      <Main>
        <SuccessSection>
          <CheckCircle>
            <span className="material-symbols-outlined">check</span>
          </CheckCircle>
          <SuccessTitle>¡Gracias por tu compra!</SuccessTitle>
          <OrderNumber>Pedido #{order.number}</OrderNumber>
        </SuccessSection>

        <DeliveryCard>
          <span className="material-symbols-outlined">local_shipping</span>
          <DeliveryInfo>
            <DeliveryTitle>Entrega Estimada</DeliveryTitle>
            <DeliveryDates>5 a 7 dias habiles</DeliveryDates>
          </DeliveryInfo>
        </DeliveryCard>

        <ContentSections>
          <Section>
            <SectionTitle>Resumen del Pedido</SectionTitle>
            <ProductList>
              {order.items.map((item) => (
                <ProductRow key={item.id}>
                  <ProductImage src={item.imageUrl} alt={item.name} />
                  <ProductInfo>
                    <div>
                      <ProductName>{item.name}</ProductName>
                      <ProductVariant>{item.variant}</ProductVariant>
                    </div>
                    <ProductBottom>
                      <ProductQty>Cant: {item.quantity}</ProductQty>
                      <ProductPrice>
                        ${(item.price * item.quantity).toFixed(2)}
                      </ProductPrice>
                    </ProductBottom>
                  </ProductInfo>
                </ProductRow>
              ))}
            </ProductList>
          </Section>

          <DetailsGrid>
            <DetailBlock>
              <DetailLabel>Direccion de Envio</DetailLabel>
              <DetailText>
                {order.shipping.fullName}
                <br />
                {order.shipping.address}
                <br />
                {order.shipping.city}, {order.shipping.state}
                <br />
                {order.shipping.country}
              </DetailText>
            </DetailBlock>
            <DetailBlock>
              <DetailLabel>Metodo de Pago</DetailLabel>
              <DetailText>
                Tarjeta
                <br />
                Terminado en •••• {order.paymentLast4}
              </DetailText>
            </DetailBlock>
          </DetailsGrid>

          <TotalsSection>
            <TotalRows>
              <TotalRow>
                <TotalRowLabel>Subtotal</TotalRowLabel>
                <span>${order.subtotal.toFixed(2)}</span>
              </TotalRow>
              <TotalRow>
                <TotalRowLabel>Envio Express</TotalRowLabel>
                <FreeShipping>Gratis</FreeShipping>
              </TotalRow>
            </TotalRows>
            <GrandTotalRow>
              <GrandTotalLabel>Total Pagado</GrandTotalLabel>
              <GrandTotalValue>${order.subtotal.toFixed(2)}</GrandTotalValue>
            </GrandTotalRow>
          </TotalsSection>
        </ContentSections>

        <CTASection>
          <PrimaryButton type="button" onClick={() => navigate("/")}>
            Volver al inicio
          </PrimaryButton>
          <SecondaryButton type="button">Mis Pedidos</SecondaryButton>
        </CTASection>

        <EditorialNote>
          <EditorialText>
            Recibiras un correo de confirmacion en unos minutos con todos los
            detalles de tu compra y el enlace de seguimiento.
          </EditorialText>
        </EditorialNote>
      </Main>
    </PageWrapper>
  );
}

export default ConfirmationPage;
