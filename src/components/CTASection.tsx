import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowRight, Mail } from "lucide-react";
import { motion } from "motion/react";

export function CTASection() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent/10 via-accent/5 to-transparent border border-accent/20 p-12 md:p-16"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
              backgroundSize: '32px 32px',
              color: 'var(--accent)',
            }} />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
            {/* Heading */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl text-foreground">
                Siap Memulai Perjalanan?
              </h2>
              <p className="text-xl text-muted-foreground">
                Bergabunglah dengan ribuan pelanggan yang puas dan rasakan perbedaan Motivo. Dapatkan penawaran eksklusif dan update terbaru.
              </p>
            </div>

            {/* Newsletter Form */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Masukkan email Anda"
                  className="pl-12 h-14 bg-background/80 backdrop-blur-sm border-border rounded-2xl"
                />
              </div>
              <Button
                size="lg"
                className="h-14 px-8 bg-accent hover:bg-accent/90 text-accent-foreground rounded-2xl whitespace-nowrap group"
              >
                Mulai Sekarang
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>Tanpa kartu kredit</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>Batalkan kapan saja</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>Diskon khusus member</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
