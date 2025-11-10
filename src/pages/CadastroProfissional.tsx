import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Upload } from "lucide-react";

const TOTAL_STEPS = 4;

const CadastroProfissional = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1 - Dados Pessoais
    fullName: "",
    email: "",
    phone: "",
    cpf: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    password: "",
    
    // Step 2 - Documentos
    rgFile: null as File | null,
    cpfFile: null as File | null,
    addressProofFile: null as File | null,
    
    // Step 3 - Verificação
    criminalRecordFile: null as File | null,
    certificatesFiles: [] as File[],
    
    // Step 4 - Serviços
    serviceCategories: [] as string[],
    serviceRadius: "",
    hourlyRate: "",
    bio: "",
  });

  const { toast } = useToast();
  const progress = (currentStep / TOTAL_STEPS) * 100;

  const handleNext = () => {
    // Basic validation
    if (currentStep === 1) {
      if (!formData.fullName || !formData.email || !formData.phone || !formData.password) {
        toast({
          title: "Campos obrigatórios",
          description: "Por favor, preencha todos os campos obrigatórios.",
          variant: "destructive",
        });
        return;
      }
    }
    
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileChange = (field: string, file: File | null) => {
    setFormData({ ...formData, [field]: file });
  };

  const handleSubmit = () => {
    toast({
      title: "Cadastro enviado!",
      description: "Sua documentação está em análise. Você receberá um e-mail em até 48h com o resultado.",
    });
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header with Progress */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <a href="/" className="text-2xl font-bold text-foreground">
                All Set
              </a>
              <span className="text-sm text-muted-foreground">
                Passo {currentStep} de {TOTAL_STEPS}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-background rounded-lg shadow-lg p-8">
            {/* Step 1: Dados Pessoais */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Dados Pessoais</h2>
                  <p className="text-muted-foreground">
                    Comece nos contando um pouco sobre você
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="fullName">Nome Completo *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(11) 99999-9999"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cpf">CPF *</Label>
                    <Input
                      id="cpf"
                      value={formData.cpf}
                      onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                      placeholder="000.000.000-00"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Senha *</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Mínimo 6 caracteres"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="address">Endereço Completo *</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Rua, número, complemento"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">Cidade *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="state">Estado *</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="SP"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Documentos */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Documentos</h2>
                  <p className="text-muted-foreground">
                    Envie seus documentos para verificação
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>RG ou CNH (frente e verso) *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                      <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Clique para fazer upload ou arraste o arquivo
                      </p>
                      <Input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileChange('rgFile', e.target.files?.[0] || null)}
                        className="hidden"
                      />
                      <Button variant="secondary" size="sm">
                        Selecionar Arquivo
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Comprovante de CPF *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                      <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Clique para fazer upload ou arraste o arquivo
                      </p>
                      <Button variant="secondary" size="sm">
                        Selecionar Arquivo
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Comprovante de Residência (últimos 3 meses) *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                      <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Conta de luz, água, telefone ou extrato bancário
                      </p>
                      <Button variant="secondary" size="sm">
                        Selecionar Arquivo
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Verificação de Antecedentes */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Verificação de Antecedentes</h2>
                  <p className="text-muted-foreground">
                    Para garantir a segurança de nossos clientes
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="bg-secondary rounded-lg p-6">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      Certificado de Antecedentes Criminais
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Você pode emitir gratuitamente em:{" "}
                      <a
                        href="https://www.gov.br/pt-br/servicos/emitir-certidao-de-antecedentes-criminais"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        gov.br/certidao-antecedentes
                      </a>
                    </p>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                      <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                      <Button variant="secondary" size="sm">
                        Fazer Upload da Certidão
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Certificados Profissionais (opcional, mas recomendado)</Label>
                    <p className="text-sm text-muted-foreground mb-3">
                      Para serviços regulamentados (ex: cuidadora, professor, eletricista), envie seus certificados, diplomas ou registros profissionais.
                    </p>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                      <Upload className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                      <Button variant="secondary" size="sm">
                        Adicionar Certificados
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Serviços e Valores */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Seus Serviços</h2>
                  <p className="text-muted-foreground">
                    Conte-nos sobre os serviços que você oferece
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Categorias de Serviço que você oferece *</Label>
                    <p className="text-sm text-muted-foreground mb-3">
                      Selecione todas as categorias que se aplicam
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {["Faxina", "Cuidadora", "Eletricista", "Encanador", "Manicure", "Jardinagem", "Pintura", "Aulas", "Reformas"].map((category) => (
                        <label key={category} className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-secondary">
                          <input type="checkbox" className="w-4 h-4" />
                          <span className="text-sm">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="serviceRadius">Raio de Atendimento (km) *</Label>
                    <Input
                      id="serviceRadius"
                      type="number"
                      value={formData.serviceRadius}
                      onChange={(e) => setFormData({ ...formData, serviceRadius: e.target.value })}
                      placeholder="Ex: 10"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hourlyRate">Valor por Hora (R$)</Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      value={formData.hourlyRate}
                      onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                      placeholder="Ex: 50"
                    />
                    <p className="text-xs text-muted-foreground">
                      Este valor é opcional e pode ser ajustado depois. Será usado como referência.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Sobre Você</Label>
                    <Textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      placeholder="Conte um pouco sobre sua experiência, especialidades e por que os clientes devem te escolher..."
                      rows={5}
                      maxLength={500}
                    />
                    <p className="text-xs text-muted-foreground text-right">
                      {formData.bio.length}/500 caracteres
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              {currentStep > 1 ? (
                <Button variant="secondary" onClick={handleBack}>
                  Voltar
                </Button>
              ) : (
                <Button variant="text" asChild>
                  <a href="/cadastro">Cancelar</a>
                </Button>
              )}

              {currentStep < TOTAL_STEPS ? (
                <Button onClick={handleNext}>
                  Próximo Passo
                </Button>
              ) : (
                <Button onClick={handleSubmit}>
                  Enviar para Análise
                </Button>
              )}
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-6 bg-primary/5 border border-primary/20 rounded-lg p-6">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Por que verificamos todos os profissionais?
            </h4>
            <p className="text-sm text-muted-foreground">
              A verificação rigorosa é o que diferencia a All Set. Queremos que nossos clientes tenham total tranquilidade ao contratar, e que você, como profissional de qualidade, seja valorizado pela sua excelência, não pelo menor preço.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CadastroProfissional;
