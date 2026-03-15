import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAppDispatch } from "../../store/hooks";
import { login } from "../../store/slices/authSlice";

import {
  PageContainer,
  TopBar,
  BackButton,
  TopBarTitle,
  Spacer,
  TitleSection,
  Title,
  Subtitle,
  Main,
  FieldsGroup,
  Field,
  Label,
  Input,
  PasswordWrapper,
  ToggleButton,
  CheckboxRow,
  Checkbox,
  CheckboxText,
  TermsLink,
  SubmitButton,
  LoginRow,
  LoginLink,
  FooterDots,
  Dot,
} from "./RegisterPage.styles";

function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !password) {
      setError("Completa todos los campos.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    dispatch(login({ email, name }));
    navigate(from, { replace: true });
  };

  return (
    <PageContainer>
      <TopBar>
        <BackButton type="button" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back</span>
        </BackButton>
        <TopBarTitle>LUXURY MEN</TopBarTitle>
        <Spacer />
      </TopBar>

      <TitleSection>
        <Title>Crear cuenta</Title>
        <Subtitle>Únete a nuestra comunidad exclusiva.</Subtitle>
      </TitleSection>

      <Main>
        <FieldsGroup>
          <Field>
            <Label>Nombre completo</Label>
            <Input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>

          <Field>
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="email@ejemplo.com"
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
          </Field>

          <Field>
            <Label>Confirmar contraseña</Label>
            <PasswordWrapper>
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <ToggleButton
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <span className="material-symbols-outlined">
                  {showConfirmPassword ? "visibility_off" : "visibility"}
                </span>
              </ToggleButton>
            </PasswordWrapper>
          </Field>

          <CheckboxRow>
            <Checkbox type="checkbox" />
            <CheckboxText>
              Al crear una cuenta, acepto los{" "}
              <TermsLink href="#">Términos de Servicio</TermsLink> y la{" "}
              <TermsLink href="#">Política de Privacidad</TermsLink>.
            </CheckboxText>
          </CheckboxRow>
        </FieldsGroup>

        {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}

        <SubmitButton type="button" onClick={handleSubmit}>
          Crear cuenta
        </SubmitButton>

        <LoginRow>
          ¿Ya tienes cuenta?
          <LoginLink to="/login" state={{ from }}>
            Inicia sesión
          </LoginLink>
        </LoginRow>
      </Main>

      <FooterDots>
        <Dot />
        <Dot />
        <Dot />
      </FooterDots>
    </PageContainer>
  );
}

export default RegisterPage;
