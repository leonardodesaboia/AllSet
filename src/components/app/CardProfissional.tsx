import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, CheckCircle } from "lucide-react";

interface CardProfissionalProps {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  reviewCount: number;
  specialties: string[];
  location: string;
  verified: boolean;
  priceRange?: string;
  bio: string;
}

export const CardProfissional = ({
  id,
  name,
  avatar,
  rating,
  reviewCount,
  specialties,
  location,
  verified,
  priceRange,
  bio,
}: CardProfissionalProps) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <Avatar className="h-16 w-16">
            <AvatarImage src={avatar} />
            <AvatarFallback className="bg-primary text-primary-foreground text-lg">
              {initials}
            </AvatarFallback>
          </Avatar>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold">{name}</h3>
                  {verified && (
                    <CheckCircle className="h-5 w-5 text-primary" title="Verificado" />
                  )}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{rating.toFixed(1)}</span>
                  <span className="text-sm text-gray-500">
                    ({reviewCount} avaliações)
                  </span>
                </div>
              </div>
              {priceRange && (
                <div className="text-sm text-gray-600">{priceRange}</div>
              )}
            </div>

            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Especialidades */}
        <div className="flex flex-wrap gap-2">
          {specialties.map((specialty, index) => (
            <Badge key={index} variant="secondary">
              {specialty}
            </Badge>
          ))}
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-600 line-clamp-2">{bio}</p>

        {/* Botão de Ação */}
        <Button asChild className="w-full bg-primary hover:bg-primary/90">
          <Link to={`/profissionais/${id}`}>Ver Perfil Completo</Link>
        </Button>
      </CardContent>
    </Card>
  );
};
