import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import ComoFunciona from "./pages/ComoFunciona";
import Servicos from "./pages/Servicos";
import Ajuda from "./pages/Ajuda";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import CadastroCliente from "./pages/CadastroCliente";
import CadastroProfissional from "./pages/CadastroProfissional";
import Profissionais from "./pages/Profissionais";
import PerfilProfissional from "./pages/PerfilProfissional";
import NotFound from "./pages/NotFound";

// App Pages - Cliente
import PedidosCliente from "./pages/app/cliente/PedidosCliente";
import NovoPedido from "./pages/app/cliente/NovoPedido";
import ServicoExpress from "./pages/app/cliente/ServicoExpress";
import ServicoSobDemanda from "./pages/app/cliente/ServicoSobDemanda";
import OrcamentosRecebidos from "./pages/app/cliente/OrcamentosRecebidos";

// App Pages - Profissional
import PedidosProfissional from "./pages/app/profissional/PedidosProfissional";

// App Pages - Compartilhadas
import Chat from "./pages/app/chat/Chat";
import Pagamentos from "./pages/app/Pagamentos";
import Perfil from "./pages/app/Perfil";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/como-funciona" element={<ComoFunciona />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/ajuda" element={<Ajuda />} />
          <Route path="/profissionais" element={<Profissionais />} />
          <Route path="/profissionais/:id" element={<PerfilProfissional />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/cadastro/cliente" element={<CadastroCliente />} />
          <Route path="/cadastro/profissional" element={<CadastroProfissional />} />

          {/* Protected Routes - Cliente */}
          <Route
            path="/app/cliente/pedidos"
            element={
              <ProtectedRoute>
                <PedidosCliente />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/cliente/pedidos/novo"
            element={
              <ProtectedRoute>
                <NovoPedido />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/cliente/pedidos/novo/express"
            element={
              <ProtectedRoute>
                <ServicoExpress />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/cliente/pedidos/novo/sob-demanda"
            element={
              <ProtectedRoute>
                <ServicoSobDemanda />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/cliente/pedidos/:pedidoId/orcamentos"
            element={
              <ProtectedRoute>
                <OrcamentosRecebidos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/cliente/pagamentos"
            element={
              <ProtectedRoute>
                <Pagamentos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/cliente/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Profissional */}
          <Route
            path="/app/profissional/pedidos"
            element={
              <ProtectedRoute>
                <PedidosProfissional />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/profissional/pagamentos"
            element={
              <ProtectedRoute>
                <Pagamentos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/profissional/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes - Compartilhadas */}
          <Route
            path="/app/chat/:pedidoId?"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
