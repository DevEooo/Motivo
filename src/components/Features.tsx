import { Card } from "./ui/card";
import { Shield, Clock, Award, Headphones, DollarSign, Zap } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Shield,
    title: "Asuransi Lengkap",
    description: "Berkendara dengan tenang. Semua sewa termasuk asuransi perlindungan penuh untuk keamanan Anda.",
  },
  {
    icon: Clock,
    title: "Tersedia 24/7",
    description: "Pesan kapan saja, ambil kapan saja. Layanan kami beroperasi sepanjang waktu untuk kenyamanan Anda.",
  },
  {
    icon: Award,
    title: "Kualitas Premium",
    description: "Hanya kendaraan terbaik. Setiap mobil dirawat secara profesional dan diperiksa secara berkala.",
  },
  {
    icon: Headphones,
    title: "Dukungan 24/7",
    description: "Tim khusus kami selalu siap membantu Anda, siang atau malam, di mana pun Anda berada.",
  },
  {
    icon: DollarSign,
    title: "Jaminan Harga Terbaik",
    description: "Tarif kompetitif tanpa biaya tersembunyi. Yang Anda lihat adalah yang Anda bayar.",
  },
  {
    icon: Zap,
    title: "Konfirmasi Instan",
    description: "Dapatkan konfirmasi dalam hitungan menit. Tanpa menunggu, tanpa ribet, hanya pemesanan cepat dan mudah.",
  },
];

export function Features() {
  return (
    <section className="py-20 md:py-32">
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
              Mengapa Memilih Kami
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl text-foreground">
            Keunggulan Motivo
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Lebih dari sekadar layanan sewa mobil. Kami menyediakan pengalaman yang dibangun atas kepercayaan, kualitas, dan layanan pelanggan yang luar biasa.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-card border-border p-8 h-full hover:border-accent/50 transition-all group">
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-7 h-7 text-accent" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
