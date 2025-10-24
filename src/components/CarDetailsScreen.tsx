import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Users, Gauge, Zap, Star, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

interface CarDetailsScreenProps {
  onBack: () => void;
  onBookNow: () => void;
}

const carDetails = {
  name: "Tesla Model S",
  category: "Premium Electric Sedan",
  price: 120,
  rating: 5,
  reviews: 248,
  image: "https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  specs: [
    { icon: Users, label: "5 Seats", value: "5 People" },
    { icon: Gauge, label: "Auto", value: "Automatic" },
    { icon: Zap, label: "Electric", value: "100% EV" },
  ],
  features: ["Premium Sound System", "Autopilot", "Glass Roof", "Heated Seats", "360° Camera", "Premium Interior"],
  description: "Experience the future of driving with the Tesla Model S. This premium electric sedan combines breathtaking performance with cutting-edge technology, offering an unparalleled driving experience."
};

export function CarDetailsScreen({ onBack, onBookNow }: CarDetailsScreenProps) {
  return (
    <div className="space-y-6 pb-24">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: -4 }}
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </motion.button>

      {/* Car Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative h-80 rounded-3xl overflow-hidden bg-secondary/50"
      >
        <ImageWithFallback
          src={carDetails.image}
          alt={carDetails.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <Badge className="absolute top-4 right-4 bg-accent/90 text-accent-foreground backdrop-blur-sm">
          Available
        </Badge>
      </motion.div>

      {/* Car Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-foreground">{carDetails.name}</h1>
            <p className="text-muted-foreground">{carDetails.category}</p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < carDetails.rating ? "fill-accent text-accent" : "text-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">({carDetails.reviews} reviews)</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-accent">${carDetails.price}</p>
            <p className="text-sm text-muted-foreground">/day</p>
          </div>
        </div>

        {/* Specs */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-foreground mb-4">Specifications</h3>
          <div className="grid grid-cols-3 gap-4">
            {carDetails.specs.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                className="flex flex-col items-center gap-3 p-4 rounded-xl bg-secondary/50 backdrop-blur-sm"
              >
                <div className="p-3 rounded-full bg-accent/10">
                  <spec.icon className="w-6 h-6 text-accent" />
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">{spec.label}</p>
                  <p className="text-foreground mt-1">{spec.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Description */}
        <Card className="bg-card border-border p-6 space-y-3">
          <h3 className="text-foreground">About this car</h3>
          <p className="text-muted-foreground leading-relaxed">{carDetails.description}</p>
        </Card>

        {/* Features */}
        <Card className="bg-card border-border p-6 space-y-4">
          <h3 className="text-foreground">Features</h3>
          <div className="grid grid-cols-2 gap-3">
            {carDetails.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                className="flex items-center gap-2 text-muted-foreground"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>{feature}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Floating Rent Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent backdrop-blur-sm"
      >
        <Button
          onClick={onBookNow}
          className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-2xl shadow-lg shadow-accent/20"
        >
          Rent Now
        </Button>
      </motion.div>
    </div>
  );
}
