import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

const highlights = [
  "Lebih dari 500 kendaraan premium di armada kami",
  "Melayani 50.000+ pelanggan yang puas",
  "Beroperasi di 25+ kota besar di seluruh dunia",
  "Tingkat kepuasan pelanggan terdepan di industri",
  "Opsi kendaraan listrik ramah lingkungan",
  "Ketentuan sewa fleksibel dari jam hingga bulan",
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <div>
                <span className="px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm">
                  Tentang Motivo
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl text-foreground">
                Mendefinisikan Ulang Sewa Mobil Mewah
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Sejak 2018, Motivo telah menjadi pilihan utama bagi pengemudi yang menuntut keunggulan. Kami percaya bahwa menyewa mobil harus sama menariknya dengan perjalanan itu sendiri.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Komitmen kami terhadap kualitas, inovasi, dan kepuasan pelanggan telah menjadikan kami layanan sewa mobil mewah dengan pertumbuhan tercepat di industri ini. Setiap perjalanan dengan Motivo dirancang untuk melampaui ekspektasi.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid md:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{highlight}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground group"
              >
                Pelajari Lebih Lanjut
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <Card className="overflow-hidden h-64 bg-secondary/50 border-border">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1706493339308-06fd5c38044b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBkcml2aW5nJTIwY2FyfGVufDF8fHx8MTc2MTI0MTA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Driving experience"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </Card>
              <Card className="overflow-hidden h-48 bg-secondary/50 border-border">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1760688192126-ceda9e1dd0c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBTVVYlMjB2ZWhpY2xlfGVufDF8fHx8MTc2MTMyNDU4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="SUV"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6 pt-12"
            >
              <Card className="overflow-hidden h-48 bg-secondary/50 border-border">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1672024110512-f7028b49db28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXIlMjBkYXJrfGVufDF8fHx8MTc2MTIzOTE4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Sports car"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </Card>
              <Card className="overflow-hidden h-64 bg-secondary/50 border-border">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Electric car"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
