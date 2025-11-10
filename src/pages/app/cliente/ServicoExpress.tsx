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
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Calendar as CalendarIcon, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const servicosExpress = [
  { id: "faxina", name: "Faxina Completa", basePrice: 120 },
  { id: "manicure", name: "Manicure em Casa", basePrice: 80 },
  { id: "cuidadora", name: "Cuidadora de Idosos", basePrice: 200 },
];

const ServicoExpress = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");
  const [quartos, setQuartos] = useState("2");
  const [banheiros, setBanheiros] = useState("1");
  const [endereco, setEndereco] = useState("");
  const [complemento, setComplemento] = useState("");

  // Calcular preço baseado nas personalizações
  const calculatePrice = () => {
    const service = servicosExpress.find((s) => s.id === selectedService);
    if (!service) return 0;

    let price = service.basePrice;

    if (selectedService === "faxina") {
      price += parseInt(quartos) * 20;
      price += parseInt(banheiros) * 15;
    }

    return price;
  };

  const handleSubmit = () => {
    // TODO: Integrar com API
    toast({
      title: "Pedido criado com sucesso!",
      description: "Você será redirecionado para o pagamento.",
    });

    setTimeout(() => {
      navigate("/app/cliente/pedidos");
    }, 2000);
  };

  const finalPrice = calculatePrice();

  return (
    <AppLayout userType="cliente">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              step > 1 ? setStep(step - 1) : navigate("/app/cliente/pedidos/novo")
            }
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">
                Serviço Express
              </h1>
              <span className="text-xs font-semibold px-3 py-1 bg-primary/10 text-primary rounded-full">
                PRATICIDADE
              </span>
            </div>
            <p className="text-gray-600 mt-1">
              Etapa {step} de 3 - Agendamento rápido • Preço fixo • Profissional Elite alocado automaticamente
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-gray-700">
            <strong>Como funciona:</strong> Você personaliza o serviço e agenda. Nós alocamos automaticamente um <strong>profissional Elite</strong> (verificado e altamente avaliado) para você. Zero complicação!
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded ${
                s <= step ? "bg-primary" : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* Etapa 1: Seleção de Serviço */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Escolha o Serviço</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Tipo de Serviço</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    {servicosExpress.map((servico) => (
                      <SelectItem key={servico.id} value={servico.id}>
                        {servico.name} - A partir de R$ {servico.basePrice}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedService === "faxina" && (
                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-semibold">Personalize seu serviço</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Número de Quartos</Label>
                      <Select value={quartos} onValueChange={setQuartos}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} quarto{num > 1 ? "s" : ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Número de Banheiros</Label>
                      <Select value={banheiros} onValueChange={setBanheiros}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} banheiro{num > 1 ? "s" : ""}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="bg-primary/10 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Preço estimado:</p>
                    <p className="text-2xl font-bold text-primary">
                      R$ {finalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              <Button
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
                disabled={!selectedService}
                onClick={() => setStep(2)}
              >
                Continuar
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Etapa 2: Data e Horário */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Escolha Data e Horário</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Data do Serviço</Label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </div>

              <div className="space-y-2">
                <Label>Horário</Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um horário" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      "08:00",
                      "09:00",
                      "10:00",
                      "11:00",
                      "14:00",
                      "15:00",
                      "16:00",
                      "17:00",
                    ].map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="endereco">
                  <MapPin className="inline h-4 w-4 mr-1" />
                  Endereço
                </Label>
                <Input
                  id="endereco"
                  placeholder="Rua, número, bairro, cidade"
                  value={endereco}
                  onChange={(e) => setEndereco(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="complemento">Complemento (opcional)</Label>
                <Textarea
                  id="complemento"
                  placeholder="Apartamento, bloco, instruções especiais..."
                  value={complemento}
                  onChange={(e) => setComplemento(e.target.value)}
                />
              </div>

              <Button
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
                disabled={!selectedDate || !selectedTime || !endereco}
                onClick={() => setStep(3)}
              >
                Continuar
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Etapa 3: Revisão e Pagamento */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Revisão e Pagamento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Resumo do Pedido */}
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg">Resumo do Pedido</h3>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Serviço:</span>
                    <span className="font-medium">
                      {servicosExpress.find((s) => s.id === selectedService)?.name}
                    </span>
                  </div>

                  {selectedService === "faxina" && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Quartos:</span>
                        <span className="font-medium">{quartos}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Banheiros:</span>
                        <span className="font-medium">{banheiros}</span>
                      </div>
                    </>
                  )}

                  <div className="flex justify-between">
                    <span className="text-gray-600">Data:</span>
                    <span className="font-medium">
                      <CalendarIcon className="inline h-3 w-3 mr-1" />
                      {selectedDate?.toLocaleDateString()} às {selectedTime}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Endereço:</span>
                    <span className="font-medium">{endereco}</span>
                  </div>

                  <div className="border-t pt-2 mt-2 flex justify-between text-lg">
                    <span className="font-bold">Total:</span>
                    <span className="font-bold text-primary">
                      R$ {finalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Simulação de Pagamento */}
              <div className="space-y-4">
                <h3 className="font-semibold">Forma de Pagamento</h3>
                <p className="text-sm text-gray-600">
                  O pagamento será processado de forma segura. O valor só será
                  liberado ao profissional após a conclusão do serviço.
                </p>

                {/* TODO: Integrar com gateway de pagamento real */}
                <div className="p-4 border rounded-lg bg-white">
                  <p className="text-sm text-center text-gray-500">
                    [Gateway de Pagamento - A ser integrado]
                  </p>
                </div>
              </div>

              <Button
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
                onClick={handleSubmit}
              >
                Confirmar e Pagar
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default ServicoExpress;
