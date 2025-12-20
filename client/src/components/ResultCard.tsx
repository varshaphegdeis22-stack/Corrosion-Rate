import { motion } from "framer-motion";
import { Gauge, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResultCardProps {
  label: string;
  value: string;
  unit?: string;
  type: "rate" | "life" | "risk";
  delay?: number;
}

export function ResultCard({ label, value, unit, type, delay = 0 }: ResultCardProps) {
  const getIcon = () => {
    switch (type) {
      case "rate": return <Gauge className="w-5 h-5 text-accent" />;
      case "life": return <Clock className="w-5 h-5 text-primary" />;
      case "risk": return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getColor = () => {
    switch (type) {
      case "rate": return "from-accent/20 to-accent/5 border-accent/20";
      case "life": return "from-primary/20 to-primary/5 border-primary/20";
      case "risk": return "from-yellow-500/20 to-yellow-500/5 border-yellow-500/20";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border p-6 backdrop-blur-sm",
        "bg-gradient-to-br shadow-xl",
        getColor()
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{label}</h3>
        <div className="p-2 rounded-lg bg-background/40 backdrop-blur-md border border-white/5">
          {getIcon()}
        </div>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold font-display tracking-tight text-white">{value}</span>
          {unit && <span className="text-sm text-muted-foreground font-mono">{unit}</span>}
        </div>
      </div>
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
    </motion.div>
  );
}
