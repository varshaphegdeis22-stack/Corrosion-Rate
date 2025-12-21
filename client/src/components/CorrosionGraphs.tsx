import { useMemo } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CorrosionGraphsProps {
  material: string;
  environment: string;
  coating: string;
  temperature: number;
}

// Material quality ranking (0-100)
const materialQualityMap: Record<string, number> = {
  "Carbon Steel": 40,
  "Cast Iron": 35,
  "Aluminum": 50,
  "Copper": 70,
  "Bronze": 75,
  "Stainless Steel (304)": 85,
  "Stainless Steel (316)": 95,
};

export function CorrosionGraphs({
  material,
  environment,
  coating,
  temperature,
}: CorrosionGraphsProps) {
  // Calculate corrosion rate for a material/environment combination
  const calculateRate = (mat: string, env: string, coat: string, temp: number): number => {
    const baseMaterialRates: Record<string, number> = {
      "Carbon Steel": 0.15,
      "Stainless Steel (304)": 0.002,
      "Stainless Steel (316)": 0.0005,
      "Aluminum": 0.01,
      "Copper": 0.003,
      "Bronze": 0.004,
      "Cast Iron": 0.12,
    };

    const environmentFactors: Record<string, number> = {
      "Atmospheric": 1.0,
      "Marine": 4.5,
      "Acidic": 8.0,
      "Alkaline": 2.5,
      "Soil": 3.2,
      "Industrial Chemical": 6.5,
      "Organic / Oil": 1.5,
      "Oxidizing": 7.0,
      "Sulfur-rich": 9.5,
    };

    const coatingFactors: Record<string, number> = {
      "None": 1.0,
      "Paint": 0.25,
      "Galvanized": 0.12,
      "Epoxy": 0.08,
      "Powder Coat": 0.15,
      "Hot-Dip Galvanized": 0.06,
      "Zinc Plating": 0.10,
    };

    let tempCorrection = Math.exp((temp - 25) / 40);
    if ((env === "Acidic" || env === "Sulfur-rich") && temp > 40) {
      tempCorrection *= 1.3;
    }
    if (temp < 0) {
      tempCorrection *= 0.6;
    }

    const baseRate = baseMaterialRates[mat] || 0.1;
    const envFactor = environmentFactors[env] || 1.0;
    const coatingFactor = coatingFactors[coat] || 1.0;

    let finalRate = baseRate * envFactor * coatingFactor * tempCorrection;
    if (mat.includes("Stainless") && coat !== "None") {
      finalRate = finalRate * 0.85;
    }
    return finalRate;
  };

  // Calculate life from rate
  const calculateLife = (rate: number): number => {
    let criticalDepth = 1.5;
    if (material === "Stainless Steel (316)") criticalDepth = 3.0;
    else if (material === "Stainless Steel (304)") criticalDepth = 2.5;
    else if (material === "Aluminum") criticalDepth = 1.0;
    else if (material === "Copper" || material === "Bronze") criticalDepth = 2.5;

    if (coating !== "None") criticalDepth += 0.1;
    return rate > 0.0001 ? Math.round(criticalDepth / rate) : 50;
  };

  // Graph 1: Estimated Life vs Environment Changes
  const lifeVsEnvironmentData = useMemo(() => {
    const environments = [
      "Atmospheric",
      "Organic / Oil",
      "Alkaline",
      "Soil",
      "Marine",
      "Industrial Chemical",
      "Oxidizing",
      "Acidic",
      "Sulfur-rich",
    ];

    return environments.map((env) => ({
      name: env.replace(" / ", "/"),
      life: calculateLife(calculateRate(material, env, coating, temperature)),
      rate: parseFloat(
        calculateRate(material, env, coating, temperature).toFixed(3)
      ),
    }));
  }, [material, coating, temperature]);

  // Graph 2: Corrosion Rate vs Material Quality (with selected material highlighted)
  const rateVsMaterialData = useMemo(() => {
    const materials = [
      "Carbon Steel",
      "Cast Iron",
      "Aluminum",
      "Copper",
      "Bronze",
      "Stainless Steel (304)",
      "Stainless Steel (316)",
    ];

    return materials.map((mat) => ({
      name: mat.replace("Stainless Steel ", "SS "),
      fullName: mat,
      rate: parseFloat(
        calculateRate(mat, environment, coating, temperature).toFixed(4)
      ),
      quality: materialQualityMap[mat] || 50,
      isSelected: mat === material,
      fill: mat === material ? "#ff6b35" : "#ff9500",
    }));
  }, [material, environment, coating, temperature]);

  const selectedMaterialQuality = materialQualityMap[material] || 50;

  return (
    <div className="w-full space-y-6">
      {/* Graph 1: Life vs Environment */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border-blue-500/20">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            Estimated Life vs Environment Type
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lifeVsEnvironmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="name"
                  stroke="rgba(255,255,255,0.5)"
                  style={{ fontSize: "12px" }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.5)"
                  style={{ fontSize: "12px" }}
                  label={{ value: "Years", angle: -90, position: "insideLeft" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    border: "1px solid rgba(100, 200, 255, 0.3)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                  formatter={(value: number) =>
                    value > 50 ? "50+ years" : `${value} years`
                  }
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Line
                  type="monotone"
                  dataKey="life"
                  stroke="#00d9ff"
                  strokeWidth={3}
                  dot={{ fill: "#00d9ff", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Service Life"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Shows how changing environments affect your{" "}
            <span className="text-cyan-400">{material}</span> component with{" "}
            <span className="text-cyan-400">
              {coating === "None" ? "no coating" : coating}
            </span>{" "}
            at <span className="text-cyan-400">{temperature}°C</span>.
          </p>
        </Card>
      </motion.div>

      {/* Graph 2: Rate vs Material Quality - With Selected Material Highlighted */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-red-500/5 border-orange-500/20">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                Corrosion Rate vs Material Quality
              </h3>
            </div>
            
            {/* Selected Material Quality Display */}
            <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-lg p-4 border border-orange-500/30 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Your Selected Material</p>
                  <p className="text-xl font-semibold text-white">{material}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Material Quality Score</p>
                  <div className="flex items-center gap-2">
                    <div className="text-3xl font-bold text-orange-400">{selectedMaterialQuality}</div>
                    <div className="text-sm text-muted-foreground">/100</div>
                  </div>
                </div>
              </div>
              <div className="mt-3 w-full bg-black/30 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                  style={{ width: `${selectedMaterialQuality}%` }}
                />
              </div>
            </div>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rateVsMaterialData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="name"
                  stroke="rgba(255,255,255,0.5)"
                  style={{ fontSize: "12px" }}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.5)"
                  style={{ fontSize: "12px" }}
                  label={{ value: "mm/year", angle: -90, position: "insideLeft" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    border: "1px solid rgba(255, 150, 0, 0.3)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                  formatter={(value: number) => value.toFixed(4)}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-black/80 border border-orange-500/50 rounded p-2">
                          <p className="text-sm text-white font-semibold">{data.fullName}</p>
                          <p className="text-sm text-orange-400">Rate: {data.rate.toFixed(4)} mm/year</p>
                          <p className="text-sm text-cyan-400">Quality: {data.quality}/100</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Bar
                  dataKey="rate"
                  fill="#ff9500"
                  radius={[8, 8, 0, 0]}
                  name="Corrosion Rate (mm/year)"
                  shape={({ x, y, width, height, fill, payload }) => {
                    const barFill = payload.fill || fill;
                    return (
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill={barFill}
                        rx={8}
                        ry={8}
                      />
                    );
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            <span className="text-orange-400">Orange bars</span> show all available materials. 
            <span className="text-red-400 ml-2">Red bar (highlighted)</span> is your selected material <span className="text-orange-400">{material}</span> in 
            <span className="text-orange-400 ml-1">{environment}</span> environment. Lower corrosion rates indicate better resistance.
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
