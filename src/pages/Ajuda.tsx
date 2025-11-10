import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  MessageCircle,
  Mail,
  Phone,
  Clock,
  Shield,
  CreditCard,
  Users,
  HelpCircle,
} from "lucide-react";

const faqGeral = [
  {
    question: "O que é a All Set?",
    answer:
      "A All Set é um marketplace de serviços que resolve o déficit de confiança e a falta de praticidade no mercado. Oferecemos dois fluxos: Serviços Express (praticidade, preço fixo) e Serviços Sob Demanda (confiança, compare orçamentos).",
  },
  {
    question: "Qual a diferença entre Serviços Express e Sob Demanda?",
    answer:
      "Serviços Express são para o dia-a-dia (faxina, manicure), com preço fixo e profissional Elite alocado automaticamente. Serviços Sob Demanda são para projetos complexos (reformas, aulas), onde você posta o projeto, recebe múltiplos orçamentos e escolhe o profissional.",
  },
  {
    question: "Como funcionam as verificações dos profissionais?",
    answer:
      "Todos os profissionais passam por checagem de antecedentes, verificação de documentos e análise de referências. Profissionais Elite (Serviços Express) têm avaliações superiores a 4.5 e histórico comprovado.",
  },
  {
    question: "A All Set é gratuita?",
    answer:
      "Sim! O cadastro e uso da plataforma são gratuitos para clientes. Cobramos uma pequena taxa de serviço apenas quando uma contratação é finalizada. Para profissionais, há planos de assinatura com benefícios exclusivos.",
  },
];

const faqServicosExpress = [
  {
    question: "Como funciona o preço fixo nos Serviços Express?",
    answer:
      "O preço é calculado automaticamente com base nas suas personalizações (ex: número de quartos, duração). Você vê o valor final antes de confirmar o agendamento. Sem surpresas!",
  },
  {
    question: "Quem escolhe o profissional nos Serviços Express?",
    answer:
      "A plataforma aloca automaticamente um profissional Elite (verificado e altamente avaliado) disponível para a data escolhida. Isso garante rapidez e qualidade.",
  },
  {
    question: "Posso reagendar um Serviço Express?",
    answer:
      "Sim! Você pode reagendar até 24h antes do horário marcado sem custos. Menos de 24h pode haver uma taxa de cancelamento.",
  },
  {
    question: "O que está incluído no serviço de faxina?",
    answer:
      "Inclui limpeza de todos os cômodos selecionados: quartos, sala, cozinha e banheiros. O profissional leva todos os produtos e equipamentos necessários.",
  },
];

const faqServicosSobDemanda = [
  {
    question: "Como funciona o pagamento via escrow?",
    answer:
      "Quando você aceita um orçamento, o pagamento é processado mas fica retido pela All Set. O dinheiro só é liberado ao profissional após você confirmar a conclusão satisfatória do serviço. Isso protege ambas as partes.",
  },
  {
    question: "Quantos orçamentos vou receber?",
    answer:
      "Você pode receber de 3 a 10 orçamentos, dependendo da complexidade do projeto e disponibilidade dos profissionais. Recomendamos esperar pelo menos 48h para receber mais propostas.",
  },
  {
    question: "Posso negociar o valor do orçamento?",
    answer:
      "Sim! Você pode conversar diretamente com o profissional via chat interno para negociar valores, prazos e detalhes do serviço.",
  },
  {
    question: "O que é a Garantia All Set?",
    answer:
      "É nossa cobertura completa: se houver qualquer problema com o serviço, mediamos a situação. Se o serviço não for realizado conforme acordado, você recebe reembolso integral. Suporte 24/7 disponível.",
  },
];

const faqPagamento = [
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos cartão de crédito (todas as bandeiras), débito, PIX e boleto bancário. O pagamento é processado de forma 100% segura pela nossa plataforma.",
  },
  {
    question: "Quando o pagamento é cobrado?",
    answer:
      "Em Serviços Express, o pagamento é cobrado na confirmação do agendamento. Em Serviços Sob Demanda, é cobrado quando você aceita um orçamento (mas fica retido até conclusão).",
  },
  {
    question: "Posso parcelar o pagamento?",
    answer:
      "Sim! Aceitamos parcelamento no cartão de crédito em até 12x para valores acima de R$ 300,00.",
  },
  {
    question: "Como funciona o reembolso?",
    answer:
      "Se houver cancelamento dentro do prazo ou problema com o serviço, o reembolso é processado em até 7 dias úteis para a mesma forma de pagamento utilizada.",
  },
];

const Ajuda = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">Central de Ajuda</h1>
              <p className="text-xl text-gray-600 mb-8">
                Encontre respostas rápidas para suas dúvidas
              </p>

              {/* Busca */}
              <div className="bg-white rounded-lg shadow-lg p-2 flex gap-2">
                <Input
                  type="text"
                  placeholder="Buscar por palavra-chave..."
                  className="border-0 focus-visible:ring-0"
                />
                <Button className="bg-primary hover:bg-primary/90">
                  Buscar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categorias Rápidas */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold text-center mb-8">
                Navegue por Categoria
              </h2>
              <div className="grid md:grid-cols-4 gap-4">
                <a href="#geral" className="flex flex-col items-center p-6 border rounded-lg hover:border-primary hover:shadow-md transition-all">
                  <HelpCircle className="h-8 w-8 text-primary mb-2" />
                  <span className="font-semibold text-center">Perguntas Gerais</span>
                </a>
                <a href="#express" className="flex flex-col items-center p-6 border rounded-lg hover:border-primary hover:shadow-md transition-all">
                  <Clock className="h-8 w-8 text-primary mb-2" />
                  <span className="font-semibold text-center">Serviços Express</span>
                </a>
                <a href="#sob-demanda" className="flex flex-col items-center p-6 border rounded-lg hover:border-primary hover:shadow-md transition-all">
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <span className="font-semibold text-center">Sob Demanda</span>
                </a>
                <a href="#pagamento" className="flex flex-col items-center p-6 border rounded-lg hover:border-primary hover:shadow-md transition-all">
                  <CreditCard className="h-8 w-8 text-primary mb-2" />
                  <span className="font-semibold text-center">Pagamentos</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Perguntas Gerais */}
              <div id="geral">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <HelpCircle className="h-6 w-6 text-primary" />
                  Perguntas Gerais
                </h2>
                <Accordion type="single" collapsible className="space-y-2">
                  {faqGeral.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`geral-${index}`}
                      className="bg-white border rounded-lg px-4"
                    >
                      <AccordionTrigger className="text-left font-semibold hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Serviços Express */}
              <div id="express">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Clock className="h-6 w-6 text-primary" />
                  Serviços Express
                </h2>
                <Accordion type="single" collapsible className="space-y-2">
                  {faqServicosExpress.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`express-${index}`}
                      className="bg-white border rounded-lg px-4"
                    >
                      <AccordionTrigger className="text-left font-semibold hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Serviços Sob Demanda */}
              <div id="sob-demanda">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-primary" />
                  Serviços Sob Demanda
                </h2>
                <Accordion type="single" collapsible className="space-y-2">
                  {faqServicosSobDemanda.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`sob-demanda-${index}`}
                      className="bg-white border rounded-lg px-4"
                    >
                      <AccordionTrigger className="text-left font-semibold hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Pagamentos */}
              <div id="pagamento">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-primary" />
                  Pagamentos e Reembolsos
                </h2>
                <Accordion type="single" collapsible className="space-y-2">
                  {faqPagamento.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`pagamento-${index}`}
                      className="bg-white border rounded-lg px-4"
                    >
                      <AccordionTrigger className="text-left font-semibold hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Ainda precisa de ajuda?</h2>
                <p className="text-xl text-gray-600">
                  Nossa equipe está pronta para ajudar você
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Canais de Atendimento */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Canais de Atendimento
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <MessageCircle className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold">Chat Online</p>
                          <p className="text-sm text-gray-600">
                            Atendimento instantâneo de Seg-Sex, 8h às 20h
                          </p>
                          <Button variant="link" className="px-0 h-auto mt-1">
                            Iniciar Chat →
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Mail className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold">E-mail</p>
                          <p className="text-sm text-gray-600">
                            contato@allset.com.br
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Resposta em até 24h úteis
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Phone className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold">Telefone</p>
                          <p className="text-sm text-gray-600">
                            0800 123 4567
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Seg-Sex, 8h às 20h | Sáb, 9h às 14h
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Formulário de Contato */}
                <Card>
                  <CardHeader>
                    <CardTitle>Envie sua Mensagem</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="nome">Nome Completo</Label>
                        <Input id="nome" placeholder="Seu nome" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">E-mail</Label>
                        <Input id="email" type="email" placeholder="seu@email.com" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="assunto">Assunto</Label>
                        <Input id="assunto" placeholder="Sobre o que você precisa de ajuda?" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="mensagem">Mensagem</Label>
                        <Textarea
                          id="mensagem"
                          placeholder="Descreva sua dúvida ou problema..."
                          rows={5}
                        />
                      </div>

                      <Button className="w-full bg-primary hover:bg-primary/90" size="lg">
                        Enviar Mensagem
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Ajuda;
