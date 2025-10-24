import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

const testimonials = [
  {
    name: "Sarah Kartika",
    role: "Eksekutif Bisnis",
    image: "https://images.unsplash.com/photo-1522199899308-2eef382e2158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MTMwMTEyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5,
    text: "Layanan yang luar biasa! Tesla Model S yang saya sewa sangat sempurna dan proses pemesanannya lancar. Motivo telah menetapkan standar baru untuk sewa mobil mewah.",
  },
  {
    name: "Michael Wijaya",
    role: "Pengusaha",
    image: "https://images.unsplash.com/photo-1598268012815-ae21095df31b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjEzMjA4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5,
    text: "Saya sudah menggunakan banyak layanan sewa mobil, tapi Motivo menonjol. Range Rover sempurna untuk perjalanan bisnis saya, dan tim dukungan 24/7 mereka sangat membantu.",
  },
  {
    name: "Emma Putri",
    role: "Travel Blogger",
    image: "https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMzE5MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 5,
    text: "Dari pemesanan hingga pengembalian, semuanya sempurna. Porsche 911 membuat road trip saya tak terlupakan. Saya pasti akan menggunakan Motivo untuk semua sewa di masa depan.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32">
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
              Ulasan Pelanggan
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl text-foreground">
            Kata Pelanggan Kami
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Jangan hanya percaya kata kami. Inilah yang dikatakan pelanggan kami yang puas tentang pengalaman mereka dengan Motivo.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="bg-card border-border p-8 h-full hover:border-accent/50 transition-all relative overflow-hidden group">
                {/* Quote Icon Background */}
                <Quote className="absolute -top-2 -right-2 w-24 h-24 text-accent/5 group-hover:text-accent/10 transition-colors" />

                <div className="relative space-y-6">
                  {/* Rating */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-muted-foreground leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <div className="relative">
                      <Avatar className="w-12 h-12 border-2 border-accent/20">
                        <ImageWithFallback
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-accent/10 text-accent">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-card" />
                    </div>
                    <div>
                      <p className="text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center space-y-2">
            <p className="text-4xl text-accent">4.9/5</p>
            <p className="text-muted-foreground">Rating Rata-Rata</p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-4xl text-accent">12K+</p>
            <p className="text-muted-foreground">Ulasan</p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-4xl text-accent">98%</p>
            <p className="text-muted-foreground">Tingkat Kepuasan</p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-4xl text-accent">85%</p>
            <p className="text-muted-foreground">Pelanggan Kembali</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
