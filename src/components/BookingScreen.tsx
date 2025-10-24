import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Calendar, MapPin, Clock, ArrowLeft, Check } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

interface BookingScreenProps {
  onBack: () => void;
}

export function BookingScreen({ onBack }: BookingScreenProps) {
  const [isBooked, setIsBooked] = useState(false);

  const handleConfirmBooking = () => {
    setIsBooked(true);
  };

  if (isBooked) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 mx-auto rounded-full bg-accent/20 flex items-center justify-center"
          >
            <Check className="w-12 h-12 text-accent" />
          </motion.div>
          <div className="space-y-2">
            <h2 className="text-foreground">Booking Confirmed!</h2>
            <p className="text-muted-foreground">Your car is ready for pickup</p>
          </div>
          <Button
            onClick={onBack}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-foreground">Complete Your Booking</h1>
      </motion.div>

      {/* Selected Car */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="bg-card border-border p-4">
          <div className="flex gap-4">
            <div className="w-32 h-24 rounded-xl overflow-hidden bg-secondary/50 flex-shrink-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tesla Model S"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="text-foreground">Tesla Model S</h3>
              <p className="text-sm text-muted-foreground">Premium Electric Sedan</p>
              <p className="text-accent">$120/day</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Booking Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <Card className="bg-card border-border p-6 space-y-6">
          <h3 className="text-foreground">Rental Details</h3>

          {/* Pickup Location */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-foreground">
              <MapPin className="w-4 h-4 text-accent" />
              Pickup Location
            </Label>
            <Input
              placeholder="Enter pickup address"
              className="bg-input-background border-border"
              defaultValue="123 Main Street, Los Angeles"
            />
          </div>

          {/* Drop-off Location */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-foreground">
              <MapPin className="w-4 h-4 text-accent" />
              Drop-off Location
            </Label>
            <Input
              placeholder="Enter drop-off address"
              className="bg-input-background border-border"
              defaultValue="123 Main Street, Los Angeles"
            />
          </div>

          <Separator className="bg-border" />

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground">
                <Calendar className="w-4 h-4 text-accent" />
                Pickup Date
              </Label>
              <Input
                type="date"
                className="bg-input-background border-border"
                defaultValue="2025-10-25"
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground">
                <Clock className="w-4 h-4 text-accent" />
                Pickup Time
              </Label>
              <Input
                type="time"
                className="bg-input-background border-border"
                defaultValue="10:00"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground">
                <Calendar className="w-4 h-4 text-accent" />
                Drop-off Date
              </Label>
              <Input
                type="date"
                className="bg-input-background border-border"
                defaultValue="2025-10-27"
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground">
                <Clock className="w-4 h-4 text-accent" />
                Drop-off Time
              </Label>
              <Input
                type="time"
                className="bg-input-background border-border"
                defaultValue="10:00"
              />
            </div>
          </div>
        </Card>

        {/* Cost Summary */}
        <Card className="bg-card border-border p-6 space-y-4">
          <h3 className="text-foreground">Cost Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-muted-foreground">
              <span>Daily rate</span>
              <span>$120</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Duration</span>
              <span>2 days</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Insurance</span>
              <span>$20</span>
            </div>
            <Separator className="bg-border" />
            <div className="flex justify-between text-foreground">
              <span>Total</span>
              <span className="text-accent">$260</span>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Floating Confirm Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent backdrop-blur-sm"
      >
        <Button
          onClick={handleConfirmBooking}
          className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-2xl shadow-lg shadow-accent/20"
        >
          Confirm Booking
        </Button>
      </motion.div>
    </div>
  );
}
