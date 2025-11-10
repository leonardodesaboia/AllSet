import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, Briefcase, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Cadastro = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="mb-6">Como você quer usar a All Set?</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Escolha a opção que melhor descreve você para começar
              </p>
            </div>

            {/* Two Paths */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Cliente */}
              <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-10 w-10 text-primary" />
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-4">Quero Contratar Serviços</h2>
                  
                  <p className="text-muted-foreground mb-6">
                    Encontre profissionais verificados para suas necessidades do dia a dia ou projetos especiais
                  </p>

                  <ul className="space-y-3 mb-8 text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Acesso a milhares de profissionais qualificados</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Pagamento seguro e garantido</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Atendimento rápido e prático</span>
                    </li>
                  </ul>

                  <Button 
                    size="lg" 
                    className="w-full"
                    onClick={() => navigate("/cadastro/cliente")}
                  >
                    Criar Conta de Cliente
                  </Button>

                  <p className="text-xs text-muted-foreground mt-4">
                    Grátis para sempre. Sem taxas de cadastro.
                  </p>
                </div>
              </Card>

              {/* Profissional */}
              <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-foreground">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-foreground/10 flex items-center justify-center">
                    <Briefcase className="h-10 w-10 text-foreground" />
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-4">Quero Trabalhar na All Set</h2>
                  
                  <p className="text-muted-foreground mb-6">
                    Seja valorizado pelo seu talento e não pelo menor preço. Junte-se aos melhores.
                  </p>

                  <ul className="space-y-3 mb-8 text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Receba leads qualificados, não leilão de preços</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Pagamento garantido pela plataforma</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Construa sua reputação com avaliações reais</span>
                    </li>
                  </ul>

                  <Button 
                    size="lg" 
                    variant="secondary"
                    className="w-full"
                    onClick={() => navigate("/cadastro/profissional")}
                  >
                    Criar Conta de Profissional
                  </Button>

                  <p className="text-xs text-muted-foreground mt-4">
                    Processo de verificação necessário para garantir qualidade.
                  </p>
                </div>
              </Card>
            </div>

            {/* Already have account */}
            <div className="text-center mt-12">
              <p className="text-muted-foreground">
                Já tem uma conta?{" "}
                <a href="/login" className="text-primary font-semibold hover:underline">
                  Fazer login
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cadastro;
