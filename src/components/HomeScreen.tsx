import { useState } from "react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Search, SlidersHorizontal } from "lucide-react";
import { CarCard } from "./CarCard";
import { motion } from "motion/react";

interface HomeScreenProps {
  onCarSelect: (carId: number) => void;
}

const categories = ["All", "SUV", "Sedan", "Electric", "Convertible", "Luxury"];

const featuredCars = [
  {
    id: 1,
    name: "Tesla Model S",
    category: "Sedan",
    price: 120,
    rating: 5,
    image: "https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: true,
  },
  {
    id: 2,
    name: "Range Rover Sport",
    category: "SUV",
    price: 150,
    rating: 5,
    image: "https://images.unsplash.com/photo-1760688192126-ceda9e1dd0c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBTVVYlMjB2ZWhpY2xlfGVufDF8fHx8MTc2MTMyNDU4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: false,
  },
  {
    id: 3,
    name: "Porsche 911",
    category: "Sports",
    price: 200,
    rating: 5,
    image: "https://images.unsplash.com/photo-1672024110512-f7028b49db28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXIlMjBkYXJrfGVufDF8fHx8MTc2MTIzOTE4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: false,
  },
  {
    id: 4,
    name: "Mercedes S-Class",
    category: "Sedan",
    price: 130,
    rating: 5,
    image: "https://images.unsplash.com/photo-1707407772603-274cc5cf18f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWRhbiUyMGNhciUyMGx1eHVyeXxlbnwxfHx8fDE3NjEyMjU4Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: false,
  },
  {
    id: 5,
    name: "BMW Z4",
    category: "Convertible",
    price: 140,
    rating: 4,
    image: "https://images.unsplash.com/photo-1707406767872-071ee811ccdd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb252ZXJ0aWJsZSUyMHNwb3J0cyUyMGNhcnxlbnwxfHx8fDE3NjEzMjMxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: false,
  },
  {
    id: 6,
    name: "Audi e-tron GT",
    category: "Electric",
    price: 160,
    rating: 5,
    image: "https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: true,
  },
];

export function HomeScreen({ onCarSelect }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4 py-8"
      >
        <h1 className="text-foreground">Find Your Perfect Ride</h1>
        <p className="text-muted-foreground">Premium cars for every journey</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search for cars..."
          className="pl-12 pr-12 h-14 bg-card border-border rounded-2xl backdrop-blur-sm"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-accent text-accent-foreground rounded-xl"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Filter Chips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide"
      >
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            className={`cursor-pointer whitespace-nowrap px-5 py-2 rounded-full transition-all ${
              selectedCategory === category
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "hover:bg-secondary"
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </motion.div>

      {/* Featured Cars */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-foreground">Featured Cars</h2>
          <button className="text-accent hover:underline">View all</button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredCars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <CarCard
                {...car}
                onClick={() => onCarSelect(car.id)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
