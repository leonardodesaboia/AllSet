import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  Baby,
  Zap,
  GraduationCap,
  Scissors,
  Wrench,
  Paintbrush,
  Droplet,
  Clock,
  Shield,
  ChevronRight,
} from "lucide-react";

// Definição dos serviços
const servicosExpress = [
  {
    id: "faxina",
    name: "Faxina Completa",
    icon: Home,
    description: "Limpeza residencial completa de quartos, sala, cozinha e banheiros",
    priceFrom: "R$ 80",
    duration: "2-4 horas",
    features: ["Preço fixo", "Agendamento instantâneo", "Profissional Elite alocado"],
  },
  {
    id: "manicure",
    name: "Manicure e Pedicure",
    icon: Scissors,
    description: "Serviço de manicure completo no conforto da sua casa",
    priceFrom: "R$ 60",
    duration: "1-2 horas",
    features: ["Preço fixo", "Materiais inclusos", "Profissional Elite alocado"],
  },
  {
    id: "cuidadora",
    name: "Cuidadora por Hora",
    icon: Baby,
    description: "Cuidadora certificada para idosos ou crianças por período",
    priceFrom: "R$ 150/dia",
    duration: "Flexível",
    features: ["Preço fixo", "Certificada", "Profissional Elite alocado"],
  },
];

const servicosSobDemanda = [
  {
    id: "eletrica",
    name: "Serviços Elétricos",
    icon: Zap,
    description: "Instalações, reparos e manutenção elétrica residencial e comercial",
    examples: ["Instalação de tomadas", "Troca de disjuntores", "Quadros elétricos"],
  },
  {
    id: "encanamento",
    name: "Serviços Hidráulicos",
    icon: Droplet,
    description: "Encanamento, vazamentos, desentupimento e instalações",
    examples: ["Reparo de vazamentos", "Desentupimento", "Instalação de torneiras"],
  },
  {
    id: "pintura",
    name: "Pintura e Reforma",
    icon: Paintbrush,
    description: "Pintura interna/externa, texturas e reformas em geral",
    examples: ["Pintura de paredes", "Aplicação de texturas", "Reformas gerais"],
  },
  {
    id: "reformas",
    name: "Reformas Complexas",
    icon: Wrench,
    description: "Reformas de cozinha, banheiro, fachada e projetos maiores",
    examples: ["Reforma de cozinha", "Reforma de banheiro", "Ampliações"],
  },
  {
    id: "aulas",
    name: "Aulas Particulares",
    icon: GraduationCap,
    description: "Aulas especializadas de idiomas, música, reforço escolar e mais",
    examples: ["Inglês", "Música", "Reforço escolar", "Preparação para vestibular"],
  },
];

const Servicos = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">Nossos Serviços</h1>
              <p className="text-xl text-gray-600">
                Dois fluxos de contratação para atender todas as suas necessidades:
                <strong> Praticidade</strong> para o dia-a-dia e <strong>Confiança</strong> para projetos complexos
              </p>
            </div>
          </div>
        </section>

        {/* Serviços Express */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {/* Header da Seção */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-3xl font-bold">Serviços Express</h2>
                    <Badge className="bg-primary text-primary-foreground">PRATICIDADE</Badge>
                  </div>
                  <p className="text-gray-600">
                    Serviços padronizáveis com preço fixo, agendamento instantâneo e profissional Elite alocado automaticamente
                  </p>
                </div>
              </div>

              {/* Grid de Serviços */}
              <div className="grid md:grid-cols-3 gap-6">
                {servicosExpress.map((servico) => {
                  const Icon = servico.icon;
                  return (
                    <Card key={servico.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-xl">{servico.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-gray-600">{servico.description}</p>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">A partir de:</span>
                            <span className="font-bold text-primary">{servico.priceFrom}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Duração:</span>
                            <span className="font-semibold">{servico.duration}</span>
                          </div>
                        </div>

                        <div className="pt-2 border-t">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Inclui:</p>
                          <ul className="space-y-1">
                            {servico.features.map((feature, idx) => (
                              <li key={idx} className="text-xs text-gray-600 flex items-center gap-1">
                                <ChevronRight className="h-3 w-3 text-primary" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                          <a href="/app/cliente/pedidos/novo/express">
                            Agendar Agora
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Serviços Sob Demanda */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {/* Header da Seção */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
                  <Shield className="h-6 w-6 text-background" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-3xl font-bold">Serviços Sob Demanda</h2>
                    <Badge className="bg-green-100 text-green-800">CONFIANÇA</Badge>
                  </div>
                  <p className="text-gray-600">
                    Para projetos complexos: poste seu projeto, receba múltiplos orçamentos, compare e escolha o melhor profissional
                  </p>
                </div>
              </div>

              {/* Grid de Serviços */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {servicosSobDemanda.map((servico) => {
                  const Icon = servico.icon;
                  return (
                    <Card key={servico.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                          <Icon className="h-6 w-6 text-foreground" />
                        </div>
                        <CardTitle className="text-xl">{servico.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-gray-600">{servico.description}</p>

                        <div className="pt-2 border-t">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Exemplos:</p>
                          <ul className="space-y-1">
                            {servico.examples.map((example, idx) => (
                              <li key={idx} className="text-xs text-gray-600 flex items-center gap-1">
                                <ChevronRight className="h-3 w-3 text-foreground" />
                                {example}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                          <a href="/app/cliente/pedidos/novo/sob-demanda">
                            Postar Projeto
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Pronto para começar?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Cadastre-se gratuitamente e tenha acesso a todos os serviços com segurança e praticidade
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="/cadastro/cliente">Cadastrar como Cliente</a>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="/cadastro/profissional">Cadastrar como Profissional</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Servicos;
