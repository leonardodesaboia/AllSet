import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Clock, Shield, Search, Calendar, CreditCard, CheckCircle2, FileText, MessageSquare, Star } from "lucide-react";

const ComoFunciona = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main>
        {/* Hero */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-6">Como Funciona a All Set</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Entenda como nossa plataforma híbrida resolve tanto a praticidade do dia-a-dia quanto a confiança em projetos importantes.
            </p>
          </div>
        </section>

        {/* Intro - Modelo Híbrido */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="mb-6">Dois Fluxos, Uma Plataforma</h2>
              <p className="text-lg text-muted-foreground">
                A All Set oferece dois caminhos distintos para você contratar serviços, dependendo da sua necessidade. Escolha entre rapidez e preço fixo, ou confiança e orçamentos personalizados.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Serviços Express</h3>
                <p className="text-muted-foreground">
                  Ideal para necessidades rotineiras e padronizáveis. Preço transparente na hora, agendamento instantâneo.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-foreground/10 flex items-center justify-center">
                  <Shield className="h-10 w-10 text-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Serviços Sob Demanda</h3>
                <p className="text-muted-foreground">
                  Perfeito para projetos complexos que exigem análise. Compare orçamentos de profissionais verificados.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Fluxo Express */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-transparent">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 mb-4">
                <Clock className="h-8 w-8 text-primary" />
                <h2>Fluxo: Serviços Express</h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Contrate em minutos, sem complicação. Da busca ao pagamento, tudo em 4 passos simples.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {/* Passo 1 */}
              <div className="relative">
                <div className="bg-background border-2 border-primary rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                    1
                  </div>
                  <Search className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Busque o Serviço</h4>
                  <p className="text-sm text-muted-foreground">
                    Digite "Faxina" ou escolha na lista de categorias
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary"></div>
              </div>

              {/* Passo 2 */}
              <div className="relative">
                <div className="bg-background border-2 border-primary rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                    2
                  </div>
                  <CheckCircle2 className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Personalize</h4>
                  <p className="text-sm text-muted-foreground">
                    Escolha tamanho do imóvel, extras. Veja o preço final na hora
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary"></div>
              </div>

              {/* Passo 3 */}
              <div className="relative">
                <div className="bg-background border-2 border-primary rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                    3
                  </div>
                  <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Agende</h4>
                  <p className="text-sm text-muted-foreground">
                    Escolha data e horário disponíveis no calendário
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary"></div>
              </div>

              {/* Passo 4 */}
              <div>
                <div className="bg-background border-2 border-primary rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                    4
                  </div>
                  <CreditCard className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Pague e Confirme</h4>
                  <p className="text-sm text-muted-foreground">
                    Pagamento seguro. Profissional Elite alocado automaticamente
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button size="lg">
                Experimentar Serviços Express
              </Button>
            </div>
          </div>
        </section>

        {/* Fluxo Sob Demanda */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 mb-4">
                <Shield className="h-8 w-8 text-foreground" />
                <h2>Fluxo: Serviços Sob Demanda</h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Para projetos que exigem confiança máxima. Compare profissionais verificados e escolha o melhor para você.
              </p>
            </div>

            <div className="grid md:grid-cols-5 gap-6 max-w-6xl mx-auto">
              {/* Passo 1 */}
              <div className="relative">
                <div className="bg-background border-2 border-border rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-xl">
                    1
                  </div>
                  <FileText className="h-8 w-8 text-foreground mx-auto mb-3" />
                  <h4 className="font-semibold mb-2 text-sm">Descreva seu Projeto</h4>
                  <p className="text-xs text-muted-foreground">
                    Conte o que precisa, anexe fotos
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border"></div>
              </div>

              {/* Passo 2 */}
              <div className="relative">
                <div className="bg-background border-2 border-border rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-xl">
                    2
                  </div>
                  <MessageSquare className="h-8 w-8 text-foreground mx-auto mb-3" />
                  <h4 className="font-semibold mb-2 text-sm">Receba Orçamentos</h4>
                  <p className="text-xs text-muted-foreground">
                    Profissionais verificados enviam propostas
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border"></div>
              </div>

              {/* Passo 3 */}
              <div className="relative">
                <div className="bg-background border-2 border-border rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-xl">
                    3
                  </div>
                  <Star className="h-8 w-8 text-foreground mx-auto mb-3" />
                  <h4 className="font-semibold mb-2 text-sm">Compare Perfis</h4>
                  <p className="text-xs text-muted-foreground">
                    Veja avaliações, certificados, experiência
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border"></div>
              </div>

              {/* Passo 4 */}
              <div className="relative">
                <div className="bg-background border-2 border-border rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-xl">
                    4
                  </div>
                  <MessageSquare className="h-8 w-8 text-foreground mx-auto mb-3" />
                  <h4 className="font-semibold mb-2 text-sm">Negocie</h4>
                  <p className="text-xs text-muted-foreground">
                    Chat direto com profissionais
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border"></div>
              </div>

              {/* Passo 5 */}
              <div>
                <div className="bg-background border-2 border-border rounded-lg p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-xl">
                    5
                  </div>
                  <CreditCard className="h-8 w-8 text-foreground mx-auto mb-3" />
                  <h4 className="font-semibold mb-2 text-sm">Pague com Segurança</h4>
                  <p className="text-xs text-muted-foreground">
                    Valor retido até conclusão
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button size="lg" variant="secondary">
                Postar Meu Projeto
              </Button>
            </div>
          </div>
        </section>

        {/* Garantias */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="mb-4">Por Que Confiar na All Set?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Não somos apenas um "agregador de contatos". Somos sua garantia de tranquilidade.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-background rounded-lg p-8">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">Verificação Rigorosa</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Checagem de antecedentes criminais</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Validação de documentos (RG, CPF, comprovante)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Certificados obrigatórios para serviços regulamentados</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Aprovação manual da equipe All Set</span>
                  </li>
                </ul>
              </div>

              <div className="bg-background rounded-lg p-8">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">Pagamento Protegido</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Seu dinheiro fica retido conosco (escrow)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Liberado só após você marcar como concluído</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Pagamento 100% online (Pix, Cartão)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Sem troca de contatos fora da plataforma</span>
                  </li>
                </ul>
              </div>

              <div className="bg-background rounded-lg p-8">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">Garantia Total</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Cobertura All Set em caso de problemas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Suporte dedicado para mediação</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Sistema de avaliações transparente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Reembolso em casos de não cumprimento</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-6">Pronto para Começar?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Junte-se a milhares de pessoas que já encontraram tranquilidade na All Set.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="/cadastro">Criar Conta Grátis</a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="/servicos">Ver Todos os Serviços</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ComoFunciona;
