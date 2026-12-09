import { Routes, Route } from "react-router-dom";

// Layouts
import SiteLayout from "../layouts/SiteLayout";
import AuthLayout from "../layouts/AuthLayout";

// Site
import Privacidade from "../pages/site/Privacidade";
import Termos from "../pages/site/Termos";
import NotFound from "../pages/site/NotFound";

// Autenticação
import Login from "../pages/auth/Login";
import Cadastrar from "../pages/auth/Cadastrar";
import RecuperarPassword from "../pages/auth/RecuperarPassword";
import RedefinirPassword from "../pages/auth/RedefinirPassword";
import VerificarEmail from "../pages/auth/VerificarEmail";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Páginas institucionais */}
      <Route element={<SiteLayout />}>
        <Route path="/privacidade" element={<Privacidade />} />
        <Route path="/termos" element={<Termos />} />
      </Route>

      {/* Login */}
      <Route element={<AuthLayout image="/img/auth/login.jpg" />}>
        <Route path="/" element={<Login />} />
      </Route>

      {/* Cadastro */}
      <Route element={<AuthLayout image="/img/auth/cadastrar.jpg" />}>
        <Route path="/cadastrar" element={<Cadastrar />} />
      </Route>

      {/* Recuperação de palavra-passe */}
      <Route element={<AuthLayout image="/img/auth/recuperar-password.jpg" />}>
        <Route
          path="/recuperar-password"
          element={<RecuperarPassword />}
        />
      </Route>

      {/* Redefinição de palavra-passe */}
      <Route element={<AuthLayout image="/img/auth/redefinir-password.jpg" />}>
        <Route
          path="/redefinir-password"
          element={<RedefinirPassword />}
        />
      </Route>

      {/* Verificação de e-mail */}
      <Route element={<AuthLayout image="/img/auth/verificar-email.jpg" />}>
        <Route
          path="/verificar-email"
          element={<VerificarEmail />}
        />
      </Route>

      {/* Página não encontrada */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}
