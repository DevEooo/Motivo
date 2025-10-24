import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, MapPin, Calendar, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1672024110512-f7028b49db28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXIlMjBkYXJrfGVufDF8fHx8MTc2MTIzOTE4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury car"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block"
            >
              <span className="px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm">
                Layanan Sewa Mobil Premium
              </span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl text-foreground tracking-tight">
              Wujudkan Impian
              <span className="block text-accent mt-2">Tanpa Batas</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Rasakan kemewahan dan kebebasan dengan armada premium kami. Dari sedan listrik hingga mobil sport, temukan kendaraan sempurna untuk setiap perjalanan Anda.
            </p>
          </motion.div>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-card/80 backdrop-blur-xl border border-border rounded-3xl p-6 md:p-8 shadow-2xl shadow-accent/5"
          >
            <div className="grid md:grid-cols-3 gap-4">
              {/* Location */}
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
                <Input
                  placeholder="Lokasi Pengambilan"
                  className="pl-12 h-14 bg-input-background border-border rounded-xl"
                  defaultValue="Jakarta, Indonesia"
                />
              </div>

              {/* Date */}
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
                <Input
                  type="date"
                  className="pl-12 h-14 bg-input-background border-border rounded-xl"
                  defaultValue="2025-10-25"
                />
              </div>

              {/* Search Button */}
              <Button className="h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl group">
                <Search className="w-5 h-5 mr-2" />
                Cari Mobil
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 pt-8"
          >
            <div className="space-y-2">
              <p className="text-4xl text-accent">500+</p>
              <p className="text-muted-foreground">Mobil Premium</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl text-accent">50K+</p>
              <p className="text-muted-foreground">Pelanggan Puas</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl text-accent">4.9★</p>
              <p className="text-muted-foreground">Rating Rata-Rata</p>
            </div>
          </motion.div>
        </div>
      </div>


    </section>
  );
}
