import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  User, 
  MapPin, 
  Calendar, 
  Settings, 
  CreditCard, 
  Bell, 
  Shield, 
  LogOut,
  ChevronRight 
} from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

const tripHistory = [
  {
    id: 1,
    car: "Tesla Model S",
    date: "Oct 15-17, 2025",
    status: "Completed",
    cost: "$240",
    image: "https://images.unsplash.com/photo-1610470850940-27b52ca7c0fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHRlc2xhfGVufDF8fHx8MTc2MTI4OTEyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    car: "Range Rover Sport",
    date: "Oct 8-10, 2025",
    status: "Completed",
    cost: "$300",
    image: "https://images.unsplash.com/photo-1760688192126-ceda9e1dd0c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBTVVYlMjB2ZWhpY2xlfGVufDF8fHx8MTc2MTMyNDU4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 3,
    car: "Porsche 911",
    date: "Sep 28-30, 2025",
    status: "Completed",
    cost: "$400",
    image: "https://images.unsplash.com/photo-1672024110512-f7028b49db28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcG9ydHMlMjBjYXIlMjBkYXJrfGVufDF8fHx8MTc2MTIzOTE4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
];

const settingsOptions = [
  { icon: User, label: "Edit Profile", action: "profile" },
  { icon: CreditCard, label: "Payment Methods", action: "payment" },
  { icon: Bell, label: "Notifications", action: "notifications" },
  { icon: Shield, label: "Privacy & Security", action: "privacy" },
  { icon: Settings, label: "Preferences", action: "preferences" },
];

export function ProfileScreen() {
  return (
    <div className="space-y-6 pb-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Avatar className="w-20 h-20 border-2 border-accent">
                <AvatarFallback className="bg-accent/10 text-accent">JD</AvatarFallback>
              </Avatar>
            </motion.div>
            <div className="flex-1 space-y-1">
              <h2 className="text-foreground">John Doe</h2>
              <p className="text-muted-foreground">john.doe@email.com</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Los Angeles, CA</span>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-border hover:bg-secondary"
            >
              Edit
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-3 gap-4"
      >
        <Card className="bg-card border-border p-4 text-center space-y-2">
          <p className="text-2xl text-accent">12</p>
          <p className="text-sm text-muted-foreground">Total Trips</p>
        </Card>
        <Card className="bg-card border-border p-4 text-center space-y-2">
          <p className="text-2xl text-accent">$2.4K</p>
          <p className="text-sm text-muted-foreground">Total Spent</p>
        </Card>
        <Card className="bg-card border-border p-4 text-center space-y-2">
          <p className="text-2xl text-accent">4.9</p>
          <p className="text-sm text-muted-foreground">Rating</p>
        </Card>
      </motion.div>

      {/* Trip History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-foreground">Recent Trips</h3>
          <button className="text-accent hover:underline text-sm">View all</button>
        </div>

        <div className="space-y-3">
          {tripHistory.map((trip, index) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
            >
              <Card className="bg-card border-border p-4 hover:bg-secondary/50 transition-colors cursor-pointer">
                <div className="flex gap-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden bg-secondary/50 flex-shrink-0">
                    <ImageWithFallback
                      src={trip.image}
                      alt={trip.car}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-foreground">{trip.car}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{trip.date}</span>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-accent">{trip.cost}</p>
                    <p className="text-xs text-green-500">{trip.status}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-4"
      >
        <h3 className="text-foreground">Settings</h3>
        <Card className="bg-card border-border divide-y divide-border">
          {settingsOptions.map((option, index) => (
            <motion.button
              key={option.action}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
              whileHover={{ x: 4 }}
              className="w-full flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
            >
              <div className="p-2 rounded-lg bg-accent/10">
                <option.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="flex-1 text-left text-foreground">{option.label}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </motion.button>
          ))}
        </Card>
      </motion.div>

      {/* Logout Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Button
          variant="outline"
          className="w-full border-destructive text-destructive hover:bg-destructive hover:text-white"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>
      </motion.div>
    </div>
  );
}
