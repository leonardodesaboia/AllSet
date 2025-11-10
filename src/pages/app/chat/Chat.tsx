import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Paperclip, MoreVertical } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isCurrentUser: boolean;
}

// Mock data
const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "prof-1",
    senderName: "Maria Silva",
    content: "Olá! Confirmei o agendamento para amanhã às 14h.",
    timestamp: "2025-11-10T10:30:00",
    isCurrentUser: false,
  },
  {
    id: "2",
    senderId: "cliente-1",
    senderName: "Você",
    content: "Perfeito! Você precisa de algum material específico?",
    timestamp: "2025-11-10T10:32:00",
    isCurrentUser: true,
  },
  {
    id: "3",
    senderId: "prof-1",
    senderName: "Maria Silva",
    content:
      "Não, já tenho todos os produtos de limpeza. Só preciso que deixe as chaves com o porteiro caso não esteja em casa.",
    timestamp: "2025-11-10T10:35:00",
    isCurrentUser: false,
  },
  {
    id: "4",
    senderId: "cliente-1",
    senderName: "Você",
    content: "Combinado! Vou deixar as chaves com o porteiro. Obrigado!",
    timestamp: "2025-11-10T10:37:00",
    isCurrentUser: true,
  },
];

const Chat = () => {
  const { pedidoId } = useParams();
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // TODO: Determinar dinamicamente baseado no usuário logado
  const userType = "cliente";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: "cliente-1",
      senderName: "Você",
      content: newMessage,
      timestamp: new Date().toISOString(),
      isCurrentUser: true,
    };

    setMessages([...messages, message]);
    setNewMessage("");

    // TODO: Enviar mensagem para API
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <AppLayout userType={userType}>
      <div className="max-w-5xl mx-auto h-[calc(100vh-6rem)]">
        <Card className="h-full flex flex-col">
          {/* Header do Chat */}
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    MS
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">Maria Silva</CardTitle>
                  <p className="text-sm text-gray-500">
                    Pedido #{pedidoId} - Faxina Completa
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>

          {/* Área de Mensagens */}
          <CardContent className="flex-1 p-0 overflow-hidden">
            <ScrollArea className="h-full p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isCurrentUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[70%] ${
                        message.isCurrentUser ? "order-2" : "order-1"
                      }`}
                    >
                      <div
                        className={`rounded-lg p-3 ${
                          message.isCurrentUser
                            ? "bg-primary text-primary-foreground"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">
                          {message.content}
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 px-1">
                        {new Date(message.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </CardContent>

          {/* Input de Mensagem */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon">
                <Paperclip className="h-5 w-5" />
              </Button>

              <Input
                placeholder="Digite sua mensagem..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />

              <Button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="bg-primary hover:bg-primary/90"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Pressione Enter para enviar, Shift+Enter para nova linha
            </p>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Chat;
