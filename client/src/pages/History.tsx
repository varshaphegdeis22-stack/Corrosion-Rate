import { Navigation } from "@/components/Navigation";
import { useCorrosionHistory } from "@/hooks/use-corrosion";
import { motion } from "framer-motion";
import { FileText, Calendar, ArrowUpRight, Loader2 } from "lucide-react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function History() {
  const { data: history, isLoading } = useCorrosionHistory();

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-28 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-display font-bold text-white mb-2">Analysis History</h1>
            <p className="text-muted-foreground">Archive of all previous material degradation calculations.</p>
          </motion.div>
          
          <div className="flex gap-4">
            <div className="bg-card px-4 py-3 rounded-xl border border-white/5 flex flex-col items-center min-w-[100px]">
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-mono">Total Runs</span>
              <span className="text-2xl font-bold text-white">{history?.length || 0}</span>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
          {isLoading ? (
            <div className="p-20 flex items-center justify-center text-muted-foreground">
              <Loader2 className="w-8 h-8 animate-spin mr-3" />
              Loading records...
            </div>
          ) : history && history.length > 0 ? (
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-xs uppercase tracking-wider font-mono text-muted-foreground">Date</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider font-mono text-muted-foreground">Material</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider font-mono text-muted-foreground">Environment</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider font-mono text-muted-foreground">Coating</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider font-mono text-muted-foreground text-right">Temp (°C)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((item, i) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <TableCell className="font-mono text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        {item.createdAt ? format(new Date(item.createdAt), 'MMM d, yyyy') : '-'}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-white">{item.material}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                        {item.environment}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.coating}</TableCell>
                    <TableCell className="text-right font-mono text-muted-foreground">{item.temperature}°</TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="p-20 text-center">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-muted-foreground opacity-50" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">No History Found</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Start by running a new analysis on the dashboard to populate your history log.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
