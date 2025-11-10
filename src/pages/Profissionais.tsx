import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CardProfissional } from "@/components/app/CardProfissional";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";

// Mock data
const mockProfissionais = [
  {
    id: "1",
    name: "Maria Silva",
    rating: 4.9,
    reviewCount: 127,
    specialties: ["Faxina", "Limpeza Profunda", "Organização"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 80-150/h",
    bio: "Profissional com 10 anos de experiência em limpeza residencial e comercial. Trabalho com produtos de alta qualidade e tenho compromisso com a satisfação do cliente.",
  },
  {
    id: "2",
    name: "João Costa",
    rating: 4.8,
    reviewCount: 89,
    specialties: ["Elétrica", "Instalação", "Manutenção"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 100-200/h",
    bio: "Eletricista certificado com mais de 15 anos de experiência. Formado em Eletrotécnica e registrado no CREA. Atendo emergências 24h.",
  },
  {
    id: "3",
    name: "Ana Paula Santos",
    rating: 5.0,
    reviewCount: 203,
    specialties: ["Manicure", "Pedicure", "Design de Unhas"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 60-120",
    bio: "Manicure profissional formada com especialização em design de unhas e nail art. Atendimento domiciliar com todos os materiais necessários, incluindo esterilizador UV.",
  },
  {
    id: "4",
    name: "Carlos Mendes",
    rating: 4.7,
    reviewCount: 56,
    specialties: ["Encanamento", "Hidráulica", "Desentupimento"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 90-180/h",
    bio: "Encanador com vasta experiência em reparos hidráulicos, instalações e manutenção preventiva. Trabalho com equipamentos modernos de detecção de vazamentos.",
  },
  {
    id: "5",
    name: "Fernanda Lima",
    rating: 4.9,
    reviewCount: 142,
    specialties: ["Cuidadora de Idosos", "Enfermagem", "Acompanhamento"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 150-250/dia",
    bio: "Técnica em enfermagem com 8 anos de experiência como cuidadora de idosos. Experiência com Alzheimer, Parkinson e reabilitação pós-AVC. Disponível para plantões de 12h ou 24h.",
  },
  {
    id: "6",
    name: "Roberto Alves",
    rating: 4.6,
    reviewCount: 73,
    specialties: ["Pintura", "Textura", "Reformas"],
    location: "São Paulo, SP",
    verified: true,
    priceRange: "R$ 80-150/h",
    bio: "Pintor profissional com experiência em pintura residencial, comercial e texturização. Trabalho com todas as técnicas: pintura lisa, textura, grafiato e efeitos especiais.",
  },
];

const categorias = [
  "Todas",
  "Faxina",
  "Elétrica",
  "Encanamento",
  "Pintura",
  "Manicure",
  "Cuidadora",
  "Aulas",
];

const Profissionais = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [ordenacao, setOrdenacao] = useState("rating");

  const filteredProfissionais = mockProfissionais
    .filter((prof) => {
      const matchSearch =
        searchTerm === "" ||
        prof.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prof.specialties.some((s) =>
          s.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchCategoria =
        categoria === "Todas" || prof.specialties.includes(categoria);

      return matchSearch && matchCategoria;
    })
    .sort((a, b) => {
      if (ordenacao === "rating") return b.rating - a.rating;
      if (ordenacao === "reviews") return b.reviewCount - a.reviewCount;
      return 0;
    });

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">
                Encontre Profissionais Verificados
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Todos os profissionais passam por verificação de antecedentes e
                são avaliados por clientes reais
              </p>

              {/* Barra de Busca */}
              <div className="bg-white rounded-lg shadow-lg p-3 flex gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 border-r">
                  <Search className="h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Buscar por nome ou serviço..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Buscar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Filtros e Listagem */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {/* Filtros */}
            <div className="flex flex-wrap gap-4 mb-8">
              <Select value={categoria} onValueChange={setCategoria}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categorias.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={ordenacao} onValueChange={setOrdenacao}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Melhor Avaliação</SelectItem>
                  <SelectItem value="reviews">Mais Avaliações</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Mais Filtros
              </Button>
            </div>

            {/* Resultados */}
            <div className="mb-4">
              <p className="text-gray-600">
                {filteredProfissionais.length} profissiona
                {filteredProfissionais.length === 1 ? "l encontrado" : "is encontrados"}
              </p>
            </div>

            {/* Grid de Profissionais */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProfissionais.map((profissional) => (
                <CardProfissional key={profissional.id} {...profissional} />
              ))}
            </div>

            {filteredProfissionais.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600">
                  Nenhum profissional encontrado com os filtros selecionados.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Profissionais;
