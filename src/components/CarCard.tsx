import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

interface CarCardProps {
  image: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  electric?: boolean;
  onClick?: () => void;
}

export function CarCard({ image, name, category, price, rating, electric, onClick }: CarCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Card 
        className="overflow-hidden bg-card border-border cursor-pointer group"
        onClick={onClick}
      >
        <div className="relative h-48 overflow-hidden bg-secondary/50">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {electric && (
            <Badge className="absolute top-3 right-3 bg-accent/90 text-accent-foreground backdrop-blur-sm">
              Electric
            </Badge>
          )}
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="text-foreground">{name}</h3>
              <p className="text-muted-foreground text-sm">{category}</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < rating ? "fill-accent text-accent" : "text-muted-foreground/30"
                  }`}
                />
              ))}
              <span className="text-sm text-muted-foreground ml-1">({rating}.0)</span>
            </div>
            <div className="text-right">
              <p className="text-accent">${price}</p>
              <p className="text-xs text-muted-foreground">/day</p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
