import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Star,
  MapPin,
  CheckCircle,
  Clock,
  Shield,
  Award,
  Calendar,
  ArrowLeft,
  MessageCircle,
  Globe,
} from "lucide-react";

// Mock data - substituir por chamada de API
const mockProfissionalData: Record<string, any> = {
  "1": {
    id: "1",
    name: "Maria Silva",
    avatar: "",
    rating: 4.9,
    reviewCount: 127,
    completedJobs: 245,
    specialties: ["Faxina", "Limpeza Profunda", "Organização"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 80-150/h",
    bio: "Profissional com 10 anos de experiência em limpeza residencial e comercial. Especializada em limpeza profunda e organização de ambientes. Trabalho com produtos de alta qualidade e tenho compromisso com a satisfação do cliente. Atendo residências, apartamentos, escritórios e espaços comerciais. Possuo todos os equipamentos necessários e uso produtos eco-friendly quando solicitado.",
    experience: "10 anos",
    memberSince: "2020-01-15",
    certifications: [
      "Certificado em Limpeza Profissional - SENAC",
      "Curso de Organização de Ambientes - Instituto Marie Kondo",
      "Treinamento em Produtos de Limpeza Sustentáveis",
      "Primeiros Socorros - Cruz Vermelha",
    ],
    servicesOffered: [
      "Faxina Completa (quartos, sala, cozinha, banheiros)",
      "Limpeza Profunda (móveis, cortinas, estofados)",
      "Organização de Ambientes",
      "Limpeza Pós-Obra",
      "Limpeza de Escritórios",
    ],
    responseTime: "Menos de 2 horas",
    languages: ["Português", "Espanhol"],
    reviews: [
      {
        id: "1",
        clientName: "João P.",
        rating: 5,
        comment:
          "Excelente profissional! Muito atenciosa e caprichosa. Deixou minha casa brilhando e ainda organizou todos os armários. Super recomendo!",
        date: "2025-10-28",
      },
      {
        id: "2",
        clientName: "Ana M.",
        rating: 5,
        comment: "Pontual e muito eficiente. Deixou minha casa impecável! Já agendei a próxima faxina com ela.",
        date: "2025-10-15",
      },
      {
        id: "3",
        clientName: "Carlos S.",
        rating: 4,
        comment:
          "Bom trabalho, muito profissional. Apenas achei um pouco caro, mas vale a pena pela qualidade.",
        date: "2025-10-01",
      },
      {
        id: "4",
        clientName: "Mariana L.",
        rating: 5,
        comment: "Maria é incrível! Sempre muito cuidadosa com meus objetos e super carismática. Contrato mensalmente.",
        date: "2025-09-20",
      },
      {
        id: "5",
        clientName: "Ricardo F.",
        rating: 5,
        comment: "Profissional excepcional. Fez limpeza pós-obra e o resultado ficou perfeito!",
        date: "2025-09-05",
      },
    ],
  },
  "2": {
    id: "2",
    name: "João Costa",
    avatar: "",
    rating: 4.8,
    reviewCount: 89,
    completedJobs: 156,
    specialties: ["Elétrica", "Instalação", "Manutenção"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 100-200/h",
    bio: "Eletricista certificado com mais de 15 anos de experiência. Especializado em instalações residenciais e comerciais. Trabalho com normas de segurança e uso equipamentos de proteção individual. Formado em Eletrotécnica e registrado no CREA. Atendo emergências 24h e ofereço garantia em todos os serviços realizados.",
    experience: "15 anos",
    memberSince: "2019-05-20",
    certifications: [
      "NR10 - Segurança em Instalações Elétricas",
      "Certificado CREA - SP",
      "Técnico em Eletrotécnica - SENAI",
      "Curso de Energia Solar Fotovoltaica",
      "Certificação em Automação Residencial",
    ],
    servicesOffered: [
      "Instalação de Tomadas e Interruptores",
      "Troca de Disjuntores e Quadros Elétricos",
      "Instalação de Ventiladores e Lustres",
      "Manutenção Elétrica Preventiva",
      "Instalação de Chuveiro Elétrico",
      "Instalação de Sistema de Energia Solar",
      "Automação Residencial",
    ],
    responseTime: "Menos de 4 horas",
    languages: ["Português"],
    reviews: [
      {
        id: "1",
        clientName: "Fernanda L.",
        rating: 5,
        comment:
          "Resolveu meu problema elétrico rapidamente. Muito profissional e explicou tudo direitinho!",
        date: "2025-10-25",
      },
      {
        id: "2",
        clientName: "Roberto M.",
        rating: 4,
        comment: "Bom serviço, chegou no horário combinado. Só achei o preço um pouco elevado.",
        date: "2025-10-10",
      },
      {
        id: "3",
        clientName: "Paula S.",
        rating: 5,
        comment: "João é muito competente! Instalou todo o sistema elétrico da minha casa nova. Trabalho impecável!",
        date: "2025-09-28",
      },
      {
        id: "4",
        clientName: "André C.",
        rating: 5,
        comment: "Atendeu minha emergência em pleno domingo. Muito dedicado e honesto. Recomendo!",
        date: "2025-09-15",
      },
    ],
  },
  "3": {
    id: "3",
    name: "Ana Paula Santos",
    avatar: "",
    rating: 5.0,
    reviewCount: 203,
    completedJobs: 412,
    specialties: ["Manicure", "Pedicure", "Design de Unhas"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 60-120",
    bio: "Manicure profissional formada com especialização em design de unhas e nail art. Atendimento domiciliar com todos os materiais necessários, incluindo esterilizador UV. Trabalho com as melhores marcas do mercado e sempre em busca das últimas tendências. Produtos importados disponíveis sob encomenda.",
    experience: "8 anos",
    memberSince: "2018-03-10",
    certifications: [
      "Formação em Manicure e Pedicure - SENAC",
      "Especialização em Nail Design",
      "Curso de Alongamento de Unhas em Gel",
      "Certificação em Biossegurança",
      "Workshop Internacional de Nail Art",
    ],
    servicesOffered: [
      "Manicure Completa",
      "Pedicure Completa",
      "Alongamento de Unhas (Gel/Fibra)",
      "Nail Art e Decoração",
      "Blindagem de Unhas",
      "Spa para Mãos e Pés",
      "Remoção Profissional de Cutículas",
    ],
    responseTime: "Menos de 3 horas",
    languages: ["Português", "Inglês"],
    reviews: [
      {
        id: "1",
        clientName: "Juliana M.",
        rating: 5,
        comment: "Ana Paula é simplesmente perfeita! As unhas ficam impecáveis e duram muito. Vale cada centavo!",
        date: "2025-11-01",
      },
      {
        id: "2",
        clientName: "Camila R.",
        rating: 5,
        comment: "Melhor manicure que já tive! Atenciosa, caprichosa e super pontual. Já virei cliente fiel!",
        date: "2025-10-20",
      },
      {
        id: "3",
        clientName: "Beatriz L.",
        rating: 5,
        comment: "Nail art perfeita! Ela fez exatamente o design que eu queria. Super recomendo!",
        date: "2025-10-08",
      },
      {
        id: "4",
        clientName: "Renata P.",
        rating: 5,
        comment: "Profissional excepcional. Trabalha com produtos de qualidade e é super higiênica.",
        date: "2025-09-25",
      },
      {
        id: "5",
        clientName: "Sofia T.",
        rating: 5,
        comment: "Ana é maravilhosa! Sempre pontual e as unhas ficam perfeitas por semanas!",
        date: "2025-09-10",
      },
    ],
  },
  "4": {
    id: "4",
    name: "Carlos Mendes",
    avatar: "",
    rating: 4.7,
    reviewCount: 56,
    completedJobs: 98,
    specialties: ["Encanamento", "Hidráulica", "Desentupimento"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 90-180/h",
    bio: "Encanador com vasta experiência em reparos hidráulicos, instalações e manutenção preventiva. Formado em Técnico em Edificações com especialização em sistemas hidráulicos. Trabalho com equipamentos modernos de detecção de vazamentos e desentupimento. Atendo emergências e ofereço garantia de 90 dias em todos os serviços.",
    experience: "12 anos",
    memberSince: "2019-08-15",
    certifications: [
      "Técnico em Edificações - SENAI",
      "Certificação em Sistemas Hidráulicos",
      "Curso de Detecção de Vazamentos",
      "Treinamento em Instalação de Aquecedores",
      "NR35 - Trabalho em Altura",
    ],
    servicesOffered: [
      "Desentupimento de Pias, Ralos e Vasos",
      "Detecção e Reparo de Vazamentos",
      "Instalação de Torneiras e Registros",
      "Troca de Encanamento",
      "Instalação de Aquecedores (Gás/Elétrico)",
      "Manutenção de Caixas D'água",
      "Instalação de Filtros e Purificadores",
    ],
    responseTime: "Menos de 6 horas",
    languages: ["Português"],
    reviews: [
      {
        id: "1",
        clientName: "Marcos V.",
        rating: 5,
        comment: "Carlos resolveu um vazamento que outros encanadores não conseguiram encontrar. Muito competente!",
        date: "2025-10-18",
      },
      {
        id: "2",
        clientName: "Luciana B.",
        rating: 4,
        comment: "Bom profissional, resolveu o problema rapidamente. Preço justo.",
        date: "2025-10-05",
      },
      {
        id: "3",
        clientName: "Pedro H.",
        rating: 5,
        comment: "Desentupiu meu banheiro em menos de 1 hora. Muito eficiente!",
        date: "2025-09-22",
      },
      {
        id: "4",
        clientName: "Adriana K.",
        rating: 4,
        comment: "Trabalho bem feito. Chegou um pouco atrasado mas compensou com qualidade.",
        date: "2025-09-08",
      },
    ],
  },
  "5": {
    id: "5",
    name: "Fernanda Lima",
    avatar: "",
    rating: 4.9,
    reviewCount: 142,
    completedJobs: 89,
    specialties: ["Cuidadora de Idosos", "Enfermagem", "Acompanhamento"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 150-250/dia",
    bio: "Técnica em enfermagem com 8 anos de experiência como cuidadora de idosos. Atenciosa, paciente e dedicada ao bem-estar dos meus pacientes. Experiência com Alzheimer, Parkinson e reabilitação pós-AVC. Administro medicações, auxílio em higiene pessoal, preparo de refeições especiais e acompanhamento em consultas médicas. Disponível para plantões de 12h ou 24h.",
    experience: "8 anos",
    memberSince: "2018-11-20",
    certifications: [
      "Técnica em Enfermagem - COREN Ativo",
      "Curso de Cuidador de Idosos - SENAC",
      "Especialização em Alzheimer e Demências",
      "Curso de Primeiros Socorros Avançado",
      "Treinamento em Cuidados Paliativos",
    ],
    servicesOffered: [
      "Cuidados com Higiene Pessoal",
      "Administração de Medicamentos",
      "Acompanhamento em Consultas",
      "Preparo de Refeições Especiais",
      "Auxílio em Fisioterapia",
      "Monitoramento de Sinais Vitais",
      "Companhia e Apoio Emocional",
    ],
    responseTime: "Menos de 12 horas",
    languages: ["Português"],
    reviews: [
      {
        id: "1",
        clientName: "Maria Clara S.",
        rating: 5,
        comment: "Fernanda cuidou da minha mãe com muito carinho e profissionalismo. Não tenho palavras para agradecer!",
        date: "2025-10-30",
      },
      {
        id: "2",
        clientName: "José A.",
        rating: 5,
        comment: "Excelente profissional! Muito atenciosa com meu pai que tem Alzheimer. Recomendo de olhos fechados!",
        date: "2025-10-12",
      },
      {
        id: "3",
        clientName: "Helena F.",
        rating: 5,
        comment: "Fernanda é um anjo! Cuida da minha avó com tanto amor e dedicação. Gratidão eterna!",
        date: "2025-09-28",
      },
      {
        id: "4",
        clientName: "Roberto N.",
        rating: 4,
        comment: "Boa cuidadora, meu pai gosta muito dela. Pontual e responsável.",
        date: "2025-09-15",
      },
      {
        id: "5",
        clientName: "Cristina M.",
        rating: 5,
        comment: "Profissional exemplar. Minha mãe melhorou muito depois que Fernanda começou a cuidar dela.",
        date: "2025-08-30",
      },
    ],
  },
  "6": {
    id: "6",
    name: "Roberto Alves",
    avatar: "",
    rating: 4.6,
    reviewCount: 73,
    completedJobs: 134,
    specialties: ["Pintura", "Textura", "Reformas"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 80-150/h",
    bio: "Pintor profissional com experiência em pintura residencial, comercial e texturização. Trabalho com todas as técnicas: pintura lisa, textura, grafiato, marmorizado e efeitos especiais. Uso tintas de primeira linha e preparo adequado das superfícies para garantir durabilidade. Orçamento sem compromisso e prazo de entrega garantido.",
    experience: "13 anos",
    memberSince: "2019-02-10",
    certifications: [
      "Curso Profissionalizante de Pintura - SENAI",
      "Especialização em Texturas Decorativas",
      "Curso de Pintura Industrial",
      "Treinamento em NR35 - Trabalho em Altura",
    ],
    servicesOffered: [
      "Pintura Interna e Externa",
      "Aplicação de Texturas (Grafiato, Rústica)",
      "Pintura de Portões e Grades",
      "Pintura de Fachadas",
      "Impermeabilização",
      "Efeitos Decorativos (Marmorizado, Cimento Queimado)",
      "Reparo de Paredes (Massa Corrida)",
    ],
    responseTime: "Menos de 8 horas",
    languages: ["Português"],
    reviews: [
      {
        id: "1",
        clientName: "Sandra P.",
        rating: 5,
        comment: "Roberto pintou meu apartamento inteiro e ficou perfeito! Trabalho limpo e bem feito.",
        date: "2025-10-22",
      },
      {
        id: "2",
        clientName: "Miguel O.",
        rating: 4,
        comment: "Bom pintor, cumpriu o prazo. Preço justo e qualidade boa.",
        date: "2025-10-08",
      },
      {
        id: "3",
        clientName: "Vanessa R.",
        rating: 5,
        comment: "Excelente! Aplicou textura na minha sala e ficou lindo. Super recomendo!",
        date: "2025-09-25",
      },
      {
        id: "4",
        clientName: "Eduardo M.",
        rating: 4,
        comment: "Trabalho bom. Atrasou 1 dia mas compensou com a qualidade.",
        date: "2025-09-10",
      },
      {
        id: "5",
        clientName: "Larissa T.",
        rating: 5,
        comment: "Profissional dedicado e caprichoso. Pintou a fachada da minha casa e ficou show!",
        date: "2025-08-28",
      },
    ],
  },
};

const PerfilProfissional = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const profissional = mockProfissionalData[id || "1"];

  if (!profissional) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Profissional não encontrado</h1>
            <Button onClick={() => navigate("/profissionais")}>
              Voltar para listagem
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const initials = profissional.name
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 bg-gray-50">
        {/* Header do Perfil */}
        <section className="bg-white border-b">
          <div className="container mx-auto px-4 py-8">
            <Button
              variant="ghost"
              onClick={() => navigate("/profissionais")}
              className="mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar */}
              <Avatar className="h-32 w-32">
                <AvatarImage src={profissional.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                  {initials}
                </AvatarFallback>
              </Avatar>

              {/* Informações Principais */}
              <div className="flex-1">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-3xl font-bold">{profissional.name}</h1>
                      {profissional.verified && (
                        <CheckCircle
                          className="h-6 w-6 text-primary"
                          title="Verificado"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold text-lg">
                          {profissional.rating.toFixed(1)}
                        </span>
                        <span className="text-gray-600">
                          ({profissional.reviewCount} avaliações)
                        </span>
                      </div>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">
                        {profissional.completedJobs} trabalhos concluídos
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{profissional.location}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary mb-2">
                      {profissional.priceRange}
                    </div>
                    <Button size="lg" className="bg-primary hover:bg-primary/90">
                      Solicitar Serviço
                    </Button>
                  </div>
                </div>

                {/* Especialidades */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {profissional.specialties.map((specialty: string, index: number) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conteúdo */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Coluna Principal */}
            <div className="md:col-span-2 space-y-6">
              {/* Sobre */}
              <Card>
                <CardHeader>
                  <CardTitle>Sobre</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">
                    {profissional.bio}
                  </p>
                </CardContent>
              </Card>

              {/* Serviços Oferecidos */}
              {profissional.servicesOffered && (
                <Card>
                  <CardHeader>
                    <CardTitle>Serviços Oferecidos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {profissional.servicesOffered.map(
                        (service: string, index: number) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-gray-700"
                          >
                            <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <span>{service}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Avaliações */}
              <Card>
                <CardHeader>
                  <CardTitle>Avaliações ({profissional.reviewCount})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {profissional.reviews.map((review: any) => (
                    <div key={review.id}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{review.clientName}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(review.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                      {review.id !== profissional.reviews[profissional.reviews.length - 1].id && (
                        <Separator className="mt-4" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Informações Adicionais */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Informações</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-600">Experiência</p>
                      <p className="font-semibold">{profissional.experience}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-600">Membro desde</p>
                      <p className="font-semibold">
                        {new Date(profissional.memberSince).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-600">Verificações</p>
                      <p className="font-semibold text-green-600">
                        Identidade • Antecedentes
                      </p>
                    </div>
                  </div>

                  {profissional.responseTime && (
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-5 w-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Tempo de Resposta</p>
                        <p className="font-semibold">{profissional.responseTime}</p>
                      </div>
                    </div>
                  )}

                  {profissional.languages && (
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-gray-600" />
                      <div>
                        <p className="text-sm text-gray-600">Idiomas</p>
                        <p className="font-semibold">
                          {profissional.languages.join(", ")}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Certificações */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Certificações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {profissional.certifications.map(
                      (cert: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{cert}</span>
                        </li>
                      )
                    )}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PerfilProfissional;
