import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { FeatureCard } from "@/components/FeatureCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sparkles,
  Clock,
  Shield,
  Lock,
  CheckCircle2,
  Home,
  Baby,
  Zap,
  GraduationCap,
  Scissors,
  Wrench,
  Search
} from "lucide-react";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-secondary py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="mb-6">
                O fim da desconfiança. A praticidade de ter um app para tudo.
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Da faxina do dia-a-dia à cuidadora do seu bebê, encontre profissionais verificados e com garantia em um só lugar.
              </p>

              {/* Search Bar */}
              <div className="bg-background rounded-lg shadow-lg p-2 flex gap-2 max-w-2xl mx-auto">
                <div className="flex-1 flex items-center gap-2 px-3">
                  <Search className="h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Qual serviço você precisa hoje?"
                    className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
                <Button size="lg">
                  Buscar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Dual Flow Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">O Modelo Híbrido da All Set</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Dois fluxos de contratação distintos: <strong>Praticidade</strong> para o dia-a-dia ou <strong>Confiança</strong> para projetos complexos. Você escolhe.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Serviços Express */}
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <Clock className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold">Serviços Express</h3>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-primary text-primary-foreground rounded-full">
                    PRATICIDADE
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Inspirado em: Parafuzo</strong>
                </p>
                <p className="text-muted-foreground mb-6">
                  Serviços padronizáveis: faxina, manicure, cuidadora por hora. Preço fixo, agendamento instantâneo, profissional Elite alocado automaticamente.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Preço fixo calculado na hora</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Agende em poucos cliques</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Nós alocamos um profissional Elite</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Zero complicação</span>
                  </li>
                </ul>
                <Button variant="secondary" className="w-full" size="lg">
                  Ver Serviços Express
                </Button>
              </div>

              {/* Serviços Sob Demanda */}
              <div className="bg-secondary border-2 border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
                      <Shield className="h-6 w-6 text-background" />
                    </div>
                    <h3 className="text-2xl font-bold">Serviços Sob Demanda</h3>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-green-100 text-green-800 rounded-full">
                    CONFIANÇA
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Inspirado em: Triider</strong>
                </p>
                <p className="text-muted-foreground mb-6">
                  Serviços complexos: reformas, aulas especializadas, babá mensalista. Compare orçamentos, escolha seu profissional, pagamento via escrow.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Poste seu projeto com fotos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Receba múltiplos orçamentos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Você escolhe o profissional</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Pagamento seguro (escrow) + Garantia</span>
                  </li>
                </ul>
                <Button className="w-full" size="lg">
                  Postar Projeto
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Architecture Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="mb-4">A Arquitetura da Confiança</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Resolvemos o <strong>déficit de confiança</strong> do mercado. Cada profissional passa por verificação rigorosa e todos os pagamentos são protegidos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              <FeatureCard
                icon={Shield}
                title="Profissionais Verificados"
                description="Checagem de antecedentes, referências e documentos obrigatórios. Apenas profissionais Elite nos Serviços Express."
              />
              <FeatureCard
                icon={Lock}
                title="Pagamento Escrow"
                description="Nos Serviços Sob Demanda, seu pagamento fica retido pela All Set e só é liberado após confirmação do serviço."
              />
              <FeatureCard
                icon={Sparkles}
                title="Garantia All Set"
                description="Cobertura completa em ambos os fluxos. Suporte 24/7, mediação de disputas e reembolso se necessário."
              />
            </div>
          </div>
        </section>

        {/* Popular Categories */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Categorias Populares</h2>
              <p className="text-xl text-muted-foreground">
                Os serviços mais procurados na All Set
              </p>
              <Button asChild variant="outline" className="mt-4">
                <a href="/profissionais">Ver Todos os Profissionais</a>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              <ServiceCard
                icon={Home}
                title="Faxina"
                description="Profissionais experientes"
                href="/servicos/faxina"
              />
              <ServiceCard
                icon={Baby}
                title="Cuidadora"
                description="Certificadas e verificadas"
                href="/servicos/cuidadora"
              />
              <ServiceCard
                icon={Zap}
                title="Eletricista"
                description="Rápido e seguro"
                href="/servicos/eletricista"
              />
              <ServiceCard
                icon={GraduationCap}
                title="Aulas"
                description="Professores qualificados"
                href="/servicos/aulas"
              />
              <ServiceCard
                icon={Scissors}
                title="Manicure"
                description="No conforto da sua casa"
                href="/servicos/manicure"
              />
              <ServiceCard
                icon={Wrench}
                title="Encanador"
                description="Problemas resolvidos"
                href="/servicos/encanador"
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">O Que Dizem Nossos Usuários</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-background rounded-lg p-6 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-primary">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "Finalmente um lugar onde posso contratar serviços sem medo. A verificação dos profissionais me dá total tranquilidade."
                </p>
                <p className="font-semibold">Maria Silva</p>
                <p className="text-sm text-muted-foreground">São Paulo, SP</p>
              </div>

              <div className="bg-background rounded-lg p-6 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-primary">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "A praticidade de agendar uma faxina em 2 minutos mudou minha vida. E o preço é justo!"
                </p>
                <p className="font-semibold">João Santos</p>
                <p className="text-sm text-muted-foreground">Rio de Janeiro, RJ</p>
              </div>

              <div className="bg-background rounded-lg p-6 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-primary">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "Como profissional, adoro ser valorizada pelo meu trabalho e não ter que competir só por preço."
                </p>
                <p className="font-semibold">Ana Paula Costa</p>
                <p className="text-sm text-muted-foreground">Profissional All Set</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access - Demo */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-8">
              <h2 className="mb-4">Acesso Rápido - Demo</h2>
              <p className="text-lg text-gray-600">
                Explore as áreas logadas da plataforma (desenvolvimento)
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow-sm border-2 border-gray-200 hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-2">Área do Cliente</h3>
                <p className="text-gray-600 mb-4 text-sm">
                  Solicite serviços, gerencie pedidos e converse com profissionais
                </p>
                <Button asChild className="w-full bg-primary hover:bg-primary/90">
                  <a href="/app/cliente/pedidos">Acessar como Cliente</a>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border-2 border-gray-200 hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-2">Área do Profissional</h3>
                <p className="text-gray-600 mb-4 text-sm">
                  Receba oportunidades, envie orçamentos e gerencie seus serviços
                </p>
                <Button asChild className="w-full bg-primary hover:bg-primary/90">
                  <a href="/app/profissional/pedidos">Acessar como Profissional</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA for Professionals */}
        <section className="py-20 bg-gradient-to-r from-primary/90 to-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-6 text-primary-foreground">
              Você é um Profissional de Excelência?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Cansado do "leilão de leads"? Junte-se à All Set e seja pago pelo seu talento, não pelo menor preço.
            </p>
            <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
              Quero ser um Profissional All Set
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
