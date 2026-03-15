import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAppDispatch } from "../../store/hooks";
import { login } from "../../store/slices/authSlice";

import {
  PageContainer,
  Header,
  BrandName,
  BrandSubtitle,
  Main,
  FormContainer,
  FieldsGroup,
  Field,
  Label,
  Input,
  PasswordWrapper,
  ToggleButton,
  ForgotRow,
  ForgotLink,
  SubmitButton,
  RegisterRow,
  RegisterLink,
  Footer,
  Divider,
  FooterIcons,
  IconLink,
  BottomNav,
  NavItem,
} from "./LoginPage.styles";

const MOCK_USER = {
  email: "usuario@luxurymen.com",
  password: "123456",
  name: "Usuario",
};

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      dispatch(login({ email: MOCK_USER.email, name: MOCK_USER.name }));
      navigate(from, { replace: true });
    } else {
      setError("Correo o contraseña incorrectos.");
    }
  };

  return (
    <PageContainer>
      <Header>
        <BrandName>LUXURY MEN</BrandName>
        <BrandSubtitle>Maison de Couture</BrandSubtitle>
      </Header>

      <Main>
        <FormContainer>
          <FieldsGroup>
            <Field>
              <Label>Correo Electrónico</Label>
              <Input
                type="email"
                placeholder="ejemplo@luxurymen.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>

            <Field>
              <Label>Contraseña</Label>
              <PasswordWrapper>
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <ToggleButton
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </ToggleButton>
              </PasswordWrapper>
              <ForgotRow>
                <ForgotLink href="#">¿Olvidaste tu contraseña?</ForgotLink>
              </ForgotRow>
            </Field>
          </FieldsGroup>

          {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}

          <SubmitButton type="button" onClick={handleSubmit}>
            Ingresar
          </SubmitButton>

          <RegisterRow>
            ¿No tienes cuenta?{" "}
            <RegisterLink to="/registro" state={{ from }}>
              Regístrate
            </RegisterLink>
          </RegisterRow>
        </FormContainer>
      </Main>

      <Footer>
        <Divider />
        <FooterIcons>
          <IconLink href="#">
            <span className="material-symbols-outlined">language</span>
          </IconLink>
          <IconLink href="#">
            <span className="material-symbols-outlined">support_agent</span>
          </IconLink>
        </FooterIcons>
      </Footer>

      <BottomNav>
        <NavItem to="/">
          <span className="material-symbols-outlined">home</span>
        </NavItem>
        <NavItem to="/">
          <span className="material-symbols-outlined">search</span>
        </NavItem>
        <NavItem to="/carrito">
          <span className="material-symbols-outlined">shopping_bag</span>
        </NavItem>
        <NavItem to="/login" $active>
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            person
          </span>
        </NavItem>
      </BottomNav>
    </PageContainer>
  );
}

export default LoginPage;
