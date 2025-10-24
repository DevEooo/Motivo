import { Card } from "./ui/card";
import { Search, Car, Key, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Search,
    title: "Temukan Mobil Anda",
    description: "Jelajahi armada premium kami dan pilih kendaraan yang sempurna untuk kebutuhan Anda. Filter berdasarkan tipe, harga, dan fitur.",
    step: "01",
  },
  {
    icon: CheckCircle,
    title: "Pesan Online",
    description: "Selesaikan reservasi Anda dalam hitungan menit dengan proses pemesanan sederhana kami. Pilih tanggal, lokasi, dan konfirmasi.",
    step: "02",
  },
  {
    icon: Key,
    title: "Ambil & Berkendara",
    description: "Ambil mobil Anda di lokasi yang ditentukan. Tim kami memastikan serah terima yang lancar dan Anda siap berangkat.",
    step: "03",
  },
  {
    icon: Car,
    title: "Nikmati Perjalanan",
    description: "Rasakan kebebasan di jalan raya. Kembalikan mobil sesuai kenyamanan Anda dan kami akan menangani sisanya.",
    step: "04",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-secondary/30">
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
              Proses Sederhana
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl text-foreground">
            Cara Kerja
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Sewa mobil dalam empat langkah mudah. Kami telah menyederhanakan prosesnya agar Anda lebih cepat berada di jalan.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <Card className="bg-card border-border p-8 h-full hover:bg-card/80 transition-colors group">
                {/* Step Number */}
                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-2xl text-accent">{step.step}</span>
                </div>

                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <step.icon className="w-8 h-8 text-accent" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Connector Line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-accent/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
