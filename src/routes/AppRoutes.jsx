import { Routes, Route } from "react-router-dom";

// Layouts
import SiteLayout from "../layouts/SiteLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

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

//Dashboard
import TraducaoPresencial from "../pages/dashboard/TraducaoPresencial";
import TutorWeCiwa from "../pages/dashboard/TutorWeCiwa";
import TutorChat from "../pages/dashboard/TutorChat";
import Praticar from "../pages/dashboard/Praticar";
import Turmas from "../pages/dashboard/Turmas";
import Perfil from "../pages/dashboard/Perfil";
import Contactos from "../pages/dashboard/Contactos";
import Mensagens from "../pages/dashboard/Mensagens";
import Grupos from "../pages/dashboard/Grupos";
import AparelhosSeguranca from "../pages/dashboard/AparelhosSeguranca";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Páginas institucionais */}
      <Route element={<SiteLayout />}>
        <Route path="/privacidade" element={<Privacidade />} />
        <Route path="/termos" element={<Termos />} />
      </Route>

      {/* Login */}
      <Route element={<AuthLayout image="/img/auth/login.png" />}>
        <Route path="/" element={<Login />} />
      </Route>

      {/* Cadastro */}
      <Route element={<AuthLayout image="/img/auth/cadastrar.png" />}>
        <Route path="/cadastrar" element={<Cadastrar />} />
      </Route>

      {/* Recuperação de palavra-passe */}
      <Route element={<AuthLayout image="/img/auth/recuperar-password.png" />}>
        <Route
          path="/recuperar-password"
          element={<RecuperarPassword />}
        />
      </Route>

      {/* Redefinição de palavra-passe */}
      <Route element={<AuthLayout image="/img/auth/redefinir-password.png" />}>
        <Route
          path="/redefinir-password"
          element={<RedefinirPassword />}
        />
      </Route>

      {/* Verificação de e-mail */}
      <Route element={<AuthLayout image="/img/auth/verificar-email.png" />}>
        <Route
          path="/verificar-email"
          element={<VerificarEmail />}
        />
      </Route>

      {/*Rotas do dashboard*/}
      <Route element={<DashboardLayout />}>
        <Route path="/traducao-presencial" element={<TraducaoPresencial />} />
        <Route path="/tutor-weciwa" element={<TutorWeCiwa />} />
        <Route path="/tutor-weciwa/conversa" element={<TutorChat />} />
        <Route path="/praticar" element={<Praticar />} />
        <Route path="/turmas" element={<Turmas />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/contactos" element={<Contactos />} />
        <Route path="/mensagens" element={<Mensagens />} />
        <Route path="/grupos" element={<Grupos />} />
        <Route path="/aparelhos-seguranca" element={<AparelhosSeguranca />} />
      </Route>


      {/* Página não encontrada */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}
