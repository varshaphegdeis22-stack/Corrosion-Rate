import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Atom, History, GraduationCap, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Analysis", icon: LayoutDashboard },
    { href: "/learn", label: "Knowledge Base", icon: GraduationCap },
    { href: "/history", label: "History", icon: History },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-background/80 backdrop-blur-md z-50 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 shadow-lg shadow-primary/20">
          <Atom className="w-6 h-6 text-white animate-spin-slow" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white font-display">
            Corrosion<span className="text-primary">Insight</span>
          </h1>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Engineering Suite</p>
        </div>
      </div>

      <div className="flex items-center gap-1 md:gap-2">
        {links.map((link) => {
          const isActive = location === link.href;
          const Icon = link.icon;
          
          return (
            <Link key={link.href} href={link.href}>
              <div
                className={cn(
                  "relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer group overflow-hidden",
                  isActive 
                    ? "text-primary bg-primary/10" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-4 h-4 transition-transform group-hover:scale-110", isActive && "text-primary")} />
                <span className="hidden md:block font-mono tracking-tight">{link.label}</span>
                
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 border border-primary/20 rounded-lg pointer-events-none"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
