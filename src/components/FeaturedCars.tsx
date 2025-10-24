import { CarCard } from "./CarCard";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const featuredCars = [
  {
    id: 1,
    name: "Tesla Model S",
    category: "Electric Sedan",
    price: 120,
    rating: 5,
    image: "https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: true,
  },
  {
    id: 2,
    name: "Range Rover Sport",
    category: "Luxury SUV",
    price: 150,
    rating: 5,
    image: "https://images.unsplash.com/photo-1760688192126-ceda9e1dd0c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBTVVYlMjB2ZWhpY2xlfGVufDF8fHx8MTc2MTMyNDU4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: false,
  },
  {
    id: 3,
    name: "Porsche 911",
    category: "Sports Car",
    price: 200,
    rating: 5,
    image: "https://images.unsplash.com/photo-1672024110512-f7028b49db28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXIlMjBkYXJrfGVufDF8fHx8MTc2MTIzOTE4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: false,
  },
  {
    id: 4,
    name: "Mercedes S-Class",
    category: "Premium Sedan",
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
    category: "Electric Sports",
    price: 160,
    rating: 5,
    image: "https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    electric: true,
  },
];

export function FeaturedCars() {
  return (
    <section id="fleet" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <div>
            <span className="px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm">
              Armada Kami
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl text-foreground">
            Mobil Premium untuk Setiap Perjalanan
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pilih dari koleksi kendaraan mewah pilihan kami. Setiap mobil dirawat dengan teliti dan siap untuk petualangan Anda.
          </p>
        </motion.div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CarCard {...car} />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground group"
          >
            Lihat Semua Mobil
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
