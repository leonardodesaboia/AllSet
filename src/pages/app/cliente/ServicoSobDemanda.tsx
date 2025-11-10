import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Upload, X, MapPin, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

const categorias = [
  { id: "eletrica", name: "Elétrica" },
  { id: "encanamento", name: "Encanamento" },
  { id: "pintura", name: "Pintura" },
  { id: "marcenaria", name: "Marcenaria" },
  { id: "aulas", name: "Aulas Particulares" },
  { id: "outros", name: "Outros" },
];

const ServicoSobDemanda = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [categoria, setCategoria] = useState("");
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [endereco, setEndereco] = useState("");
  const [urgencia, setUrgencia] = useState("");
  const [orcamento, setOrcamento] = useState("");
  const [anexos, setAnexos] = useState<File[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAnexos([...anexos, ...files]);
  };

  const removeFile = (index: number) => {
    setAnexos(anexos.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!categoria || !titulo || !descricao || !endereco || !urgencia) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    // TODO: Integrar com API
    toast({
      title: "Pedido publicado!",
      description:
        "Profissionais verificados receberão sua solicitação e enviarão orçamentos em breve.",
    });

    setTimeout(() => {
      navigate("/app/cliente/pedidos");
    }, 2000);
  };

  return (
    <AppLayout userType="cliente">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/app/cliente/pedidos/novo")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Serviço Sob Demanda
            </h1>
            <p className="text-gray-600 mt-1">
              Descreva seu projeto e receba orçamentos de profissionais
              qualificados
            </p>
          </div>
        </div>

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Quanto mais detalhes você fornecer, melhores serão os orçamentos que
            você receberá. Inclua fotos e vídeos sempre que possível.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Detalhes do Projeto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Categoria */}
            <div className="space-y-2">
              <Label>
                Categoria <span className="text-red-500">*</span>
              </Label>
              <Select value={categoria} onValueChange={setCategoria}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categorias.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Título */}
            <div className="space-y-2">
              <Label htmlFor="titulo">
                Título do Projeto <span className="text-red-500">*</span>
              </Label>
              <Input
                id="titulo"
                placeholder="Ex: Instalação de ventilador de teto na sala"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                maxLength={100}
              />
              <p className="text-xs text-gray-500">
                {titulo.length}/100 caracteres
              </p>
            </div>

            {/* Descrição */}
            <div className="space-y-2">
              <Label htmlFor="descricao">
                Descrição Detalhada <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="descricao"
                placeholder="Descreva o que você precisa... Quanto mais detalhes, melhor!"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                rows={6}
                maxLength={1000}
              />
              <p className="text-xs text-gray-500">
                {descricao.length}/1000 caracteres
              </p>
            </div>

            {/* Endereço */}
            <div className="space-y-2">
              <Label htmlFor="endereco">
                <MapPin className="inline h-4 w-4 mr-1" />
                Local do Serviço <span className="text-red-500">*</span>
              </Label>
              <Input
                id="endereco"
                placeholder="Rua, número, bairro, cidade"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
              />
            </div>

            {/* Urgência */}
            <div className="space-y-2">
              <Label>
                Quando você precisa? <span className="text-red-500">*</span>
              </Label>
              <Select value={urgencia} onValueChange={setUrgencia}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a urgência" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgente">Urgente (1-3 dias)</SelectItem>
                  <SelectItem value="semana">Nesta semana</SelectItem>
                  <SelectItem value="mes">Neste mês</SelectItem>
                  <SelectItem value="flexivel">Flexível</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Orçamento Estimado */}
            <div className="space-y-2">
              <Label htmlFor="orcamento">
                Orçamento Estimado (opcional)
              </Label>
              <Input
                id="orcamento"
                type="number"
                placeholder="R$ 0,00"
                value={orcamento}
                onChange={(e) => setOrcamento(e.target.value)}
              />
              <p className="text-xs text-gray-500">
                Informe um valor estimado para ajudar os profissionais a
                prepararem orçamentos mais precisos
              </p>
            </div>

            {/* Anexos */}
            <div className="space-y-2">
              <Label>Fotos ou Vídeos (opcional)</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">
                    Clique para fazer upload ou arraste arquivos aqui
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, MP4 até 10MB cada
                  </p>
                </label>
              </div>

              {/* Lista de Arquivos */}
              {anexos.length > 0 && (
                <div className="space-y-2 mt-4">
                  {anexos.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-gray-50 rounded"
                    >
                      <span className="text-sm truncate">{file.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Botão de Enviar */}
            <div className="pt-4">
              <Button
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
                onClick={handleSubmit}
              >
                Publicar Projeto e Receber Orçamentos
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default ServicoSobDemanda;
