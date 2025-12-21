import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { AlertTriangle, TrendingDown, Clock, Shield, Activity, Target } from "lucide-react";

interface AnalysisMetricsProps {
  rate: number;
  life: number;
  material: string;
  environment: string;
  coating: string;
  temperature: number;
}

export function AnalysisMetrics({
  rate,
  life,
  material,
  environment,
  coating,
  temperature,
}: AnalysisMetricsProps) {
  // Calculate risk level
  const getRiskLevel = (rateVal: number) => {
    if (rateVal < 0.001) return { level: "EXCELLENT", color: "from-green-500/20 to-emerald-500/5 border-green-500/20", icon: "✓" };
    if (rateVal < 0.01) return { level: "VERY LOW", color: "from-blue-500/20 to-cyan-500/5 border-blue-500/20", icon: "↓" };
    if (rateVal < 0.05) return { level: "LOW", color: "from-cyan-500/20 to-blue-500/5 border-cyan-500/20", icon: "→" };
    if (rateVal < 0.1) return { level: "MODERATE", color: "from-yellow-500/20 to-orange-500/5 border-yellow-500/20", icon: "↑" };
    if (rateVal < 0.5) return { level: "HIGH", color: "from-orange-500/20 to-red-500/5 border-orange-500/20", icon: "↑↑" };
    return { level: "CRITICAL", color: "from-red-500/20 to-pink-500/5 border-red-500/20", icon: "⚠" };
  };

  // Calculate inspection interval
  const getInspectionInterval = (rateVal: number) => {
    if (rateVal < 0.001) return 36;
    if (rateVal < 0.01) return 24;
    if (rateVal < 0.05) return 12;
    if (rateVal < 0.1) return 9;
    if (rateVal < 0.5) return 6;
    return 3;
  };

  // Material protection score (0-100)
  const getProtectionScore = () => {
    const materialScores: Record<string, number> = {
      "Stainless Steel (316)": 95,
      "Stainless Steel (304)": 85,
      "Bronze": 75,
      "Copper": 70,
      "Aluminum": 50,
      "Carbon Steel": 40,
      "Cast Iron": 35,
    };

    let score = materialScores[material] || 50;

    // Coating bonus
    if (coating === "Hot-Dip Galvanized") score += 20;
    else if (coating === "Epoxy") score += 15;
    else if (coating === "Galvanized") score += 12;
    else if (coating === "Powder Coat") score += 10;
    else if (coating === "Paint") score += 8;
    else if (coating === "Zinc Plating") score += 5;

    // Environment penalty
    const envPenalties: Record<string, number> = {
      "Sulfur-rich": 25,
      "Acidic": 20,
      "Industrial Chemical": 18,
      "Oxidizing": 15,
      "Marine": 14,
      "Soil": 10,
      "Alkaline": 8,
      "Organic / Oil": 5,
      "Atmospheric": 3,
    };

    score -= envPenalties[environment] || 0;
    return Math.max(10, Math.min(100, score));
  };

  const riskInfo = getRiskLevel(rate);
  const inspectionMonths = getInspectionInterval(rate);
  const protectionScore = getProtectionScore();
  const temperatureRisk = temperature > 50 ? "High temp ↑" : temperature < 0 ? "Low temp ↓" : "Optimal";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Risk Level Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className={`p-4 bg-gradient-to-br ${riskInfo.color} border`}>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Corrosion Risk</h4>
            <Activity className="w-4 h-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{riskInfo.level}</p>
          <p className="text-xs text-muted-foreground">{rate.toFixed(4)} mm/year</p>
        </Card>
      </motion.div>

      {/* Inspection Interval */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Card className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/5 border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Inspection</h4>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">Every {inspectionMonths}mo</p>
          <p className="text-xs text-muted-foreground">Recommended interval</p>
        </Card>
      </motion.div>

      {/* Protection Score */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-4 bg-gradient-to-br from-emerald-500/20 to-teal-500/5 border-emerald-500/20">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Protection</h4>
            <Shield className="w-4 h-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{protectionScore}%</p>
          <div className="w-full bg-black/30 rounded-full h-1.5 mt-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
              style={{ width: `${protectionScore}%` }}
            />
          </div>
        </Card>
      </motion.div>

      {/* Service Life */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <Card className="p-4 bg-gradient-to-br from-indigo-500/20 to-blue-500/5 border-indigo-500/20">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Service Life</h4>
            <Target className="w-4 h-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{life > 50 ? "50+" : life} yrs</p>
          <p className="text-xs text-muted-foreground">Expected lifespan</p>
        </Card>
      </motion.div>

      {/* Temperature Impact */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-4 bg-gradient-to-br from-yellow-500/20 to-orange-500/5 border-yellow-500/20">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Temperature</h4>
            <TrendingDown className="w-4 h-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{temperature}°C</p>
          <p className="text-xs text-muted-foreground">{temperatureRisk}</p>
        </Card>
      </motion.div>

      {/* Recommendation Strength */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <Card className="p-4 bg-gradient-to-br from-amber-500/20 to-yellow-500/5 border-amber-500/20">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Recommendation</h4>
            <AlertTriangle className="w-4 h-4 text-muted-foreground" />
          </div>
          <p className="text-sm font-semibold text-white mb-1">
            {rate < 0.01 ? "✓ Excellent choice" : rate < 0.05 ? "→ Good selection" : "⚠ Upgrade coating"}
          </p>
          <p className="text-xs text-muted-foreground">
            {rate < 0.01 ? "Minimal intervention needed" : rate < 0.05 ? "Monitor regularly" : "Consider protection"}
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
