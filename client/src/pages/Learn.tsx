import { Navigation } from "@/components/Navigation";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Microscope, Shield } from "lucide-react";
import heroImg from "@assets/stock_images/industrial_corrosion_75f0d989.jpg";
import eduImg1 from "@assets/stock_images/industrial_corrosion_b66a5d92.jpg";
import eduImg2 from "@assets/stock_images/industrial_corrosion_0cf0a7da.jpg";

const topics = [
  {
    title: "Uniform Corrosion",
    description:
      "The most common form of corrosion characterized by a uniform attack on the entire surface of the metal.",
    icon: BookOpen,
    image: eduImg1,
    tag: "Fundamentals",
    link: "https://www.ampp.org/technical-research/impact/corrosion-basics/group-1/uniform-corrosion"
  },
  {
    title: "Pitting Corrosion",
    description:
      "A localized form of corrosion that leads to the creation of small holes or pits in the metal.",
    icon: Microscope,
    image: eduImg2,
    tag: "Analysis",
    link: "https://en.wikipedia.org/wiki/Pitting_corrosion"
  },
  {
    title: "Galvanic Corrosion",
    description:
      "Occurs when two dissimilar metals are immersed in a conductive solution and are electrically connected.",
    icon: Shield,
    image: heroImg,
    tag: "Prevention",
    link: "https://armoloy.com/understanding-galvanic-corrosion-causes-prevention-and-solutions/"
  }
];

export default function Learn() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
      <Navigation />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-[60vh] overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img
              src={heroImg}
              alt="Industrial Corrosion"
              className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          </div>

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge
                variant="outline"
                className="mb-4 text-primary border-primary/30 bg-primary/10 px-4 py-1"
              >
                Knowledge Base
              </Badge>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight">
                Understanding{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">
                  Corrosion
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Explore the fundamental mechanisms of material degradation and
                the engineering principles behind corrosion control and
                prevention.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Grid */}
        <section className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group relative bg-card/50 border border-white/5 rounded-2xl overflow-hidden hover:border-primary/30 transition-colors duration-300 flex flex-col"
                >
                  <div className="h-48 overflow-hidden relative">
                    <div className="absolute top-4 left-4 z-10">
                      <Badge className="bg-black/50 backdrop-blur-md border border-white/10 text-white">
                        {topic.tag}
                      </Badge>
                    </div>
                    <img
                      src={topic.image}
                      alt={topic.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-80" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 font-display">
                      {topic.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                      {topic.description}
                    </p>

                    <a
                      href={topic.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-sm font-medium text-primary cursor-pointer group/link"
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Info Block */}
        <section className="container mx-auto px-4 pb-20">
          <div className="bg-gradient-to-br from-secondary/50 to-background border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-display font-bold text-white mb-4">
                  Why Corrosion Matters
                </h2>
                <p className="text-muted-foreground mb-6">
                  Corrosion is a natural process that converts a refined metal
                  to a more stable form, such as its oxide, hydroxide, or
                  sulfide.
                </p>
                <ul className="space-y-3">
                  {[
                    "Structural Integrity Risk",
                    "Economic Loss",
                    "Environmental Impact"
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center text-sm text-gray-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-black/20 p-6 rounded-xl border border-white/5 font-mono text-xs text-gray-400">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <p className="mb-2">
                  <span className="text-blue-400">const</span> corrosionRate =
                  (weightLoss * K) / (density * area * time);
                </p>
                <p className="mb-2">
                  <span className="text-purple-400">if</span> (corrosionRate
                  &gt; threshold) &#123;
                </p>
                <p className="pl-4 text-orange-400">
                  initiateMaintenanceProtocol();
                </p>
                <p>&#125;</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
